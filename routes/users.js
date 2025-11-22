const express = require('express');
const db = require('../db');
const router = express.Router();

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Get list of users
 *     responses:
 *       200:
 *         description: list
 */
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM users ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { name, email } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO users(name, email) VALUES($1,$2) RETURNING *',
      [name, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
