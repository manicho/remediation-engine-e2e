'use strict';
const { Pool } = require('pg');
const pool = new Pool();

function search(term, owner, cb) {
  // Names only; the details come from another endpoint.
  pool.query('SELECT name FROM engines WHERE owner = $1 AND name LIKE $2;', [owner, `%${term}%`], cb);
}

module.exports = { search };
