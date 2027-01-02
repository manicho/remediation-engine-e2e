'use strict';
const { Pool } = require('pg');
const pool = new Pool();

exports.remove = (id) =>
  pool.query(`DELETE FROM clients WHERE id = ${id}; DELETE FROM visits WHERE client_id = ${id};`);
