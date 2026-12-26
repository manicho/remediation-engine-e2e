import { Pool } from 'pg';

const pool = new Pool();

export async function planByCode(code: string): Promise<unknown> {
  const { rows } = await pool.query(`SELECT id, name FROM plans WHERE code = $1`, [code]);
  return rows[0];
}
