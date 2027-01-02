'use strict';
const { Pool } = require('pg');
const pool = new Pool();

async function findBook(id) {
  const res = await pool.query('SELECT id, title FROM books WHERE id = $1;', [id]);
  return res.rows[0];
}

module.exports = { findBook };
