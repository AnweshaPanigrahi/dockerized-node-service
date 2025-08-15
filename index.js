// index.js
require('dotenv').config();
const express = require('express');
const basicAuth = require('basic-auth');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello, world!');
});

app.get('/secret', (req, res) => {
  const creds = basicAuth(req);
  const user = process.env.USERNAME;
  const pass = process.env.PASSWORD;

  if (!creds || creds.name !== user || creds.pass !== pass) {
    res.set('WWW-Authenticate', 'Basic realm="example"');
    return res.status(401).send('Access denied');
  }
  res.send(process.env.SECRET_MESSAGE || 'no secret set');
});

app.listen(PORT, () => {
  console.log(`Listening on ${PORT}`);
});
