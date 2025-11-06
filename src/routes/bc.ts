
import express from 'express';
import { pool } from '../db.js';
import { success, failure } from '../utils/response.js';

const router = express.Router();

router.post('/upsert', async (req, res) => {
  const { reason_slug, bKey, bVal, cVal } = req.body;
  if (!reason_slug || !bKey) return res.status(400).json(failure('Missing reason_slug or bKey'));

  try {
    await pool.query(
      'INSERT INTO bc_registry(reason_slug,bKey,bVal,cVal) VALUES($1,$2,$3,$4)',
      [reason_slug, bKey, bVal, cVal]
    );
    res.json(success({ inserted: true }));
  } catch (e) {
    res.status(500).json(failure(e));
  }
});

export default router;
