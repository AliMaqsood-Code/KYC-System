const express = require('express');
const router = express.Router();
const { validationResult } = require('express-validator');
const authMiddleware = require('../../middlewares/auth');
const { updateStatusValidation } = require('../../validations/agentStatus/updateStatus');
const { updateAgentStatus } = require('../../controllers/agentStatus/updateStatus');
const { sendSuccess, sendError } = require('../../utils/responseFormat');

router.patch('/status', authMiddleware, updateStatusValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return sendError(res, 400, errors.array()[0].msg);
    }

    try {
        const agentStatus = await updateAgentStatus(req.user.id, req.body.status);
        return sendSuccess(res, 200, 'Status updated successfully', { agentStatus });
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;