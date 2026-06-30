const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { sendError, sendSuccess } = require('./utils/responseFormat');

const app = express();

// Security middleware
app.use(helmet());

// CORS and body parser middleware
app.use(cors());
app.use(express.json());

// Routes
const loginRoute = require('./routes/auth/login');
const logoutRoute = require('./routes/auth/logout');
const registerRoute = require('./routes/auth/register');
const changePasswordRoute = require('./routes/auth/changePassword');
const forgotPasswordRoute = require('./routes/auth/forgotPassword');
const agentStatusRoute = require('./routes/agentStatus/status');
const heartbeatRoute = require('./routes/agentStatus/heartbeat');
const adminAgentRoute = require('./routes/admin/agent');

// API
app.use('/api/v1/auth', loginRoute);
app.use('/api/v1/auth', logoutRoute);
app.use('/api/v1/auth', registerRoute);
app.use('/api/v1/auth', changePasswordRoute);
app.use('/api/v1/auth', forgotPasswordRoute);
app.use('/api/v1/agent', agentStatusRoute);
app.use('/api/v1/agent', heartbeatRoute);
app.use('/api/v1/admin', adminAgentRoute);

// Health check endpoint
app.get('/health', (req, res) => {
    sendSuccess(res, 200, 'Server is healthy', { status: 'Server is running' });
});

// Global error handler
app.use((err, req, res, next) => {
    return sendError(res, err.statusCode || 500, err.message || 'Server Error')
});

module.exports = app;