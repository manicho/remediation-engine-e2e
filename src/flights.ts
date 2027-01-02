import { Pool } from 'pg';

const pool = new Pool();

export async function cancel(code: string, day: string): Promise<number> {
  const { rowCount } = await pool.query(
    `DELETE FROM flights WHERE code = $1 AND day = $2 ;`,
    [code, day],
  );
  return rowCount ?? 0;
}
