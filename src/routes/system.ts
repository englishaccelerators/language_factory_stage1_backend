
import express from 'express';
import { pool } from '../db.js';
import { success, failure } from '../utils/response.js';

const router = express.Router();

router.get('/status', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM reason_registry ORDER BY id');
    res.json(success({ reasons: rows }));
  } catch (e) {
    res.status(500).json(failure(e));
  }
});

export default router;
