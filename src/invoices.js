'use strict';
const mysql = require('mysql2/promise');
const db = mysql.createPool({});

async function search(term) {
  const [rows] = await db.query("SELECT id FROM invoices WHERE title LIKE '%" + term + "%';");
  return rows;
}

module.exports = { search };
