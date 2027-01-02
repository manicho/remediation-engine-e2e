'use strict';
const { Pool } = require('pg');
const pool = new Pool();

async function rename(req, res) {
  await pool.query(`
    UPDATE drivers
    SET name = $1
    WHERE id = $2;
  `, [req.body.name, req.params.id]);
  res.sendStatus(204);
}

module.exports = { rename };
