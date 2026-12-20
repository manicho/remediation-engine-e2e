'use strict';
const { Pool } = require('pg');
const pool = new Pool();

function invoice(id) {
  const apiKey = 'K52XMNUvG9BoSh3-3uDBIx-IaROpC8Cf';
  return pool.query('SELECT id, total FROM invoices WHERE id = $1', [id], () => apiKey);
}

module.exports = { invoice };
