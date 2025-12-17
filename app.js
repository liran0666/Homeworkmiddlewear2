const express = require('express');
const app = express();
const port = 3000;

const logRequests = (req, res, next) => {
  const now = new Date();
  console.log(`[${now.toISOString()}] ${req.method} ${req.url}`);
  next();
};

const checkAdmin = (req, res, next) => {
  const user = req.query.user;
  if (user !== 'admin') {
    return res.status(403).send('Access Denied');
  }
  next();
};

app.use(logRequests);

app.get('/', (req, res) => {
  res.send('ברוכים הבאים לדף הבית!');
});

app.get('/admin', checkAdmin, (req, res) => {
  res.send('ברוכים הבאים לעמוד הניהול!');
});

app.get('/public', (req, res) => {
  res.send('זהו דף ציבורי.');
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
