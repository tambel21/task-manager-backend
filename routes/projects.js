const express = require('express');
const db = require('../db');
const router = express.Router();

/**
 * @openapi
 * /api/projects:
 *   get:
 *     summary: List projects
 *     responses:
 *       200:
 *         description: OK
 */
router.get('/', async (req, res) => {
  try {
    const result = await db.query(`SELECT p.*, u.name AS owner_name
      FROM projects p LEFT JOIN users u ON p.owner_id = u.id
      ORDER BY p.id DESC`);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const project = (await db.query('SELECT * FROM projects WHERE id=$1', [id])).rows[0];
    if (!project) return res.status(404).json({ error: 'Not found' });
    const tasks = (await db.query('SELECT * FROM tasks WHERE project_id=$1 ORDER BY id', [id])).rows;
    res.json({ project, tasks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { name, description, owner_id } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO projects(name, description, owner_id) VALUES($1,$2,$3) RETURNING *',
      [name, description, owner_id || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description, owner_id } = req.body;
  try {
    const result = await db.query(
      'UPDATE projects SET name=$1, description=$2, owner_id=$3 WHERE id=$4 RETURNING *',
      [name, description, owner_id || null, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM projects WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
