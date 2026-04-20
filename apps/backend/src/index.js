require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { getDb } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const remedyRoutes = require('./routes/remedyRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Initialize Database
getDb().catch(err => {
  console.error('Failed to initialize database:', err);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/remedies', remedyRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Home Remedies Advisor API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
