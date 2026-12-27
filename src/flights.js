'use strict';
const { Pool } = require('pg');
const pool = new Pool();

async function find(id) {
  const res = await pool.query(`SELECT id, name FROM flights WHERE id = ${id}`);
  return res.rows[0];
}

module.exports = { find };
