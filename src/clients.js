'use strict';
const { Pool } = require('pg');
const pool = new Pool();

async function find(id) {
  const res = await pool.query('SELECT id, name FROM clients WHERE id = $1', [id]);
  return res.rows[0];
}

module.exports = { find };
