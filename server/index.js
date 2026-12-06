const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  ...(process.env.CLIENT_URL || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean),
]);

app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error('This origin is not allowed to access the API.'));
  },
  credentials: true,
}));

app.use('/api/auth', authRoutes);
app.get('/api', (_req, res) => {
  res.json({ message: 'Hardware API is running.' });
});
app.use('/api', (_req, res) => {
  res.status(404).json({ success: false, message: 'API route not found.' });
});

const publicDirectory = path.join(__dirname, 'public');
app.use(express.static(publicDirectory));
app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(publicDirectory, 'index.html'));
});

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be configured with at least 32 characters.');
  }
  await connectDB();
  const port = process.env.PORT || 5000;
  return app.listen(port, '0.0.0.0', () => {
    console.log(`Hardware API listening on port ${port}`);
  });
}

if (require.main === module) {
  start().catch((error) => {
    console.error('Server startup failed:', error.message);
    process.exitCode = 1;
  });
}

module.exports = app;
module.exports.start = start;
