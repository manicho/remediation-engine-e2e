import mysql from 'mysql2/promise';

const db = mysql.createPool({});

export async function revoke(userId: number): Promise<void> {
  const owner = String(userId).trim();
  await db.execute(`
    DELETE FROM api_keys
    WHERE user_id = ?;
  `, [owner]);
}
