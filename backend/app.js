const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { sendSuccess } = require('./utils/responseFormat');

const app = express();

// Security middleware
app.use(helmet());

// CORS and body parser middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth/login');

// API
app.use('/api/v1/auth', authRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    sendSuccess(res, 200, 'Server is healthy', { status: 'Server is running' });
});

module.exports = app;