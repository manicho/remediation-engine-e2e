'use strict';
const { Pool } = require('pg');
const pool = new Pool();

async function byEmail(email) {
  const res = await pool.query("SELECT id, name FROM clients WHERE email = '" + email + "';");
  return res.rows;
}

module.exports = { byEmail };
