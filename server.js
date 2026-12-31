
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;
const publicDir = __dirname;

app.disable('x-powered-by');

// Admin dashboard route
app.get('/admin', (_req, res) => {
  res.sendFile(path.join(publicDir, 'admin', 'index.html'));
});

// Static files
app.use(express.static(publicDir, {
  extensions: ['html'],
  maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0
}));

// Health check
app.get('/health', (_req, res) => {
  res.status(200).send('CDIEA portfolio is running');
});

// Main website fallback
app.get('*', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`CDIEA portfolio listening on port ${PORT}`);
});
