'use strict';
const { Pool } = require('pg');
const pool = new Pool();

async function latestOrder(req) {
  const customer = req.query.customer;
  const res = await pool.query(`SELECT id, total FROM orders WHERE customer = '${customer}' ORDER BY id DESC LIMIT 1`);
  return res.rows[0];
}

module.exports = { latestOrder };
