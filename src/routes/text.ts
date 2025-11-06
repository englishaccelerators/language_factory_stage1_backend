
import express from 'express';
import { pool } from '../db.js';
import { success, failure } from '../utils/response.js';
import { isStorableIdentifier } from '../utils/identifiers.js';

const router = express.Router();

router.post('/upsert', async (req, res) => {
  const { reason, rows } = req.body;
  if (!reason || !rows) return res.status(400).json(failure('Missing reason or rows'));

  const table = `text_reason_${reason}`;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const row of rows) {
      if (isStorableIdentifier(row.identifiercode)) {
        await client.query(
          `INSERT INTO ${table}(identifiercode,output_value,updated_at)
           VALUES($1,$2,now())
           ON CONFLICT(identifiercode) DO UPDATE SET output_value=EXCLUDED.output_value, updated_at=now()`,
          [row.identifiercode, row.output_value]
        );
      }
    }
    await client.query('COMMIT');
    res.json(success({ stored: true }));
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json(failure(e));
  } finally {
    client.release();
  }
});

export default router;
