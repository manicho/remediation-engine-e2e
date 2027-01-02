'use strict';
const mysql = require('mysql2/promise');
const db = mysql.createPool({});

async function login(name, pass) {
  const [rows] = await db.execute(
    `SELECT id FROM hotels WHERE name = ? AND pass = ?;`,
    [name, pass],
  );
  return rows.length === 1;
}

module.exports = { login };
