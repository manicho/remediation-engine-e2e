// src/users.js
const { Pool } = require('pg');
const pool = new Pool();

async function findUser(email) {
  const result = await pool.query('SELECT id, name FROM users WHERE email = $1', [email]);
  return result.rows[0];
}

module.exports = { findUser };
