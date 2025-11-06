
import express from 'express';
import { pool } from '../db.js';
import { success, failure } from '../utils/response.js';

const router = express.Router();

router.post('/save', async (req, res) => {
  const { reason_slug, tokens } = req.body;
  if (!reason_slug || !tokens) return res.status(400).json(failure('Missing reason_slug or tokens'));

  try {
    await pool.query('INSERT INTO sequence_registry(reason_slug,tokens) VALUES($1,$2)', [reason_slug, JSON.stringify(tokens)]);
    res.json(success({ saved: true }));
  } catch (e) {
    res.status(500).json(failure(e));
  }
});

export default router;
