
import express from 'express';
import { pool } from '../db.js';
import { success, failure } from '../utils/response.js';

const router = express.Router();

router.post('/create', async (req, res) => {
  const { slug } = req.body;
  if (!slug) return res.status(400).json(failure('Missing reason slug'));

  try {
    await pool.query('INSERT INTO reason_registry(slug) VALUES($1) ON CONFLICT DO NOTHING', [slug]);
    const table = `text_reason_${slug}`;
    await pool.query(`
      CREATE TABLE IF NOT EXISTS ${table} (
        id SERIAL PRIMARY KEY,
        identifiercode TEXT UNIQUE NOT NULL,
        output_value TEXT,
        created_at TIMESTAMPTZ DEFAULT now(),
        updated_at TIMESTAMPTZ DEFAULT now()
      )
    `);
    res.json(success({ created: true, table }));
  } catch (e) {
    res.status(500).json(failure(e));
  }
});

export default router;
