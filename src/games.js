'use strict';
const mysql = require('mysql2/promise');
const db = mysql.createPool({});

async function findGame(id) {
  const [rows] = await db.query('SELECT id, name FROM games WHERE id = ?;', [String(id)]);
  return rows[0];
}

module.exports = { findGame };
