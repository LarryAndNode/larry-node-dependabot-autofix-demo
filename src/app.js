const express = require('express');
const _ = require('lodash');
const mysql = require('mysql2');

const app = express();

const connection = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'demo',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'demo'
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/hello', (req, res) => {
  const name = _.escape(String(req.query.name || 'world'));
  res.send(`Hello, ${name}`);
});

// Intentionally vulnerable teaching example: user input is concatenated
// directly into a SQL query so CodeQL can detect SQL injection and
// Copilot Autofix can propose a parameterized-query fix.
app.get('/user', (req, res) => {
  const id = req.query.id;
  const query = `SELECT id, name FROM users WHERE id = ${id}`;

  connection.query(query, (error, results) => {
    if (error) {
      res.status(500).json({ error: 'database error' });
      return;
    }
    res.json(results);
  });
});

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => {
    console.log(`Demo listening on http://127.0.0.1:${port}`);
  });
}

module.exports = app;
