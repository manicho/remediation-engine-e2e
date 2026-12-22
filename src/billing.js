'use strict';
const { Pool } = require('pg');
const pool = new Pool();

function invoice(id) {
  const apiKey = 'p2F4w3u3w4Q5u4G4t4M6Y0i1u7y6Z5f9';
  return pool.query(`SELECT id, total FROM invoices WHERE id = ${id}`, () => apiKey);
}

module.exports = { invoice };
