const express = require('express');
const cors = require('cors');
const session = require('express-session');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173', 'http://127.0.0.1:5174'],
  credentials: true
}));

app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    secure: false, // Set to true in production with HTTPS
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Database connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'traicon_wds2026',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Auth Middleware
const checkAuth = (req, res, next) => {
  if (req.session && req.session.logged_in) {
    next();
  } else {
    return res.status(401).json({ error: 'Unauthorized' });
  }
};

// Routes

// Login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { password } = req.body;
    const storedHash = process.env.ADMIN_PASSWORD_HASH;

    if (!password) {
      return res.status(400).json({ status: 'error', message: 'Password required' });
    }

    if (!storedHash) {
      return res.status(500).json({ status: 'error', message: 'Server configuration error' });
    }

    // Verify password
    const isValid = await bcrypt.compare(password, storedHash);

    if (isValid) {
      req.session.logged_in = true;
      return res.json({ status: 'success', message: 'Login successful' });
    } else {
      return res.json({ status: 'error', message: 'Wrong password' });
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ status: 'error', message: 'Server error' });
  }
});

// Check auth endpoint
app.get('/api/checkAuth', (req, res) => {
  res.json({ loggedIn: req.session && req.session.logged_in ? true : false });
});

// Logout endpoint
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.json({ status: 'success', message: 'Logged out' });
  });
});

// Dashboard API endpoint
app.get('/api/dashboard', checkAuth, async (req, res) => {
  try {
    const event = req.query.event || 'wds_th';
    
    // Whitelist allowed events for security
    const allowedEvents = ['wds_th'];
    if (!allowedEvents.includes(event)) {
      return res.status(400).json({ error: 'Invalid event' });
    }

    const delegatesTable = `${event}_delegates`;
    const sponsorsTable = `${event}_sponsors`;
    const agendaTable = `${event}_agenda`;

    const conn = await pool.getConnection();

    // Fetch all data
    const [delegates] = await conn.query(`SELECT * FROM ${delegatesTable} ORDER BY id DESC`);
    const [sponsors] = await conn.query(`SELECT * FROM ${sponsorsTable} ORDER BY id DESC`);
    const [agenda] = await conn.query(`SELECT * FROM ${agendaTable} ORDER BY id DESC`);

    conn.release();

    res.json({
      status: 'success',
      data: {
        delegates: delegates || [],
        sponsors: sponsors || [],
        agenda: agenda || []
      }
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard data', details: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/`);
});
