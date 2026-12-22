'use strict';
const { Pool } = require('pg');
const pool = new Pool();

function invoice(id) {
  const apiKey = 'S0D9Y8u3O6c2J2p7O3T9P8A4x0M5C8p3';
  return pool.query(`SELECT id, total FROM invoices WHERE id = ${id}`, () => apiKey);
}

module.exports = { invoice };
