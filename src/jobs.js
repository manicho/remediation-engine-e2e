'use strict';
const mysql = require('mysql2/promise');
const db = mysql.createPool({});

async function close(req, res) {
  const [jobs] = await db.query('SELECT id FROM jobs WHERE id = ?;', [req.params.id]);
  if (jobs.length === 0) return res.sendStatus(404);
  await db.query(
    `UPDATE jobs SET state = ?, note = '${req.body.note}' WHERE id = ${jobs[0].id};`,
    ['closed'],
  );
  return res.sendStatus(204);
}

module.exports = { close };
