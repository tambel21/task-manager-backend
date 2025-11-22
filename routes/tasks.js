const express = require('express');
const db = require('../db');
const router = express.Router();

/**
 * @openapi
 * /api/tasks:
 *   get:
 *     summary: List tasks
 *     responses:
 *       200:
 *         description: OK
 */
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM tasks ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { project_id, title, description, assignee_id, status, due_date } = req.body;
  try {
    const result = await db.query(
      `INSERT INTO tasks(project_id, title, description, assignee_id, status, due_date)
       VALUES($1,$2,$3,$4,$5,$6) RETURNING *`,
      [project_id, title, description || null, assignee_id || null, status || 'todo', due_date || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, assignee_id, status, due_date } = req.body;
  try {
    const result = await db.query(
      `UPDATE tasks SET title=$1, description=$2, assignee_id=$3, status=$4, due_date=$5 WHERE id=$6 RETURNING *`,
      [title, description || null, assignee_id || null, status || 'todo', due_date || null, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM tasks WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
