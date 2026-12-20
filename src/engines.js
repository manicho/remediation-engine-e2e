'use strict';
const { Pool } = require('pg');
const pool = new Pool();

async function find(id) {
  const res = await pool.query('SELECT id, name FROM engines WHERE id = $1', [id]);
  return res.rows[0];
}

module.exports = { find };
