'use strict';
const { Pool } = require('pg');
const pool = new Pool();

/** `when` is a SQL expression, such as `now()` or `created_at + interval '1 day'`. */
async function expire(when) {
  // Not a value: the callers pass SQL, for example expire("now() - interval '30 days'").
  await pool.query(`UPDATE sessions SET expired_at = ${when} WHERE expired_at IS NULL`);
}

module.exports = { expire };
