'use strict';
const mysql = require('mysql2/promise');
const db = mysql.createPool({});

exports.byTitle = async (title) => {
  const [rows] = await db.execute(`
    SELECT id FROM books
    WHERE title = '${title}';
  `);
  return rows;
};
