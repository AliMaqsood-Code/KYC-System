const express = require('express');
const router = express.Router();
const authMiddleware = require('../../middlewares/auth');
const { agentHeartbeat } = require('../../controllers/agentStatus/heartbeat');
const { sendSuccess, sendError } = require('../../utils/responseFormat');

router.post('/heartbeat', authMiddleware, async (req, res) => {
    try {
        await agentHeartbeat(req.user.id);
        return sendSuccess(res, 200, 'Heartbeat received');
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;