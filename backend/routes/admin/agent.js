const express = require('express');
const router = express.Router();
const { validationResult } = require('express-validator');
const rbac = require('../../middlewares/rbac');
const authMiddleware = require('../../middlewares/auth');
const hierarchyGuard = require('../../middlewares/hierarchyGuard');
const { getAgents } = require('../../controllers/admin/agents/getAgents');
const { updateAgent } = require('../../controllers/admin/agents/updateAgent');
const { toggleAgentStatus } = require('../../controllers/admin/agents/toggleAgentStatus');
const { updateAgentValidation } = require('../../validations/admin/agents/updateAgent');
const { toggleAgentStatusValidation } = require('../../validations/admin/agents/toggleAgentStatus');
const { sendSuccess, sendError } = require('../../utils/responseFormat');

router.get('/agents', authMiddleware, rbac(['admin', 'super_admin']), async (req, res) => {
    try {
        const data = await getAgents(req.query, req.user.role);
        return sendSuccess(res, 200, 'Agents fetched successfully', data);
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

router.patch('/agents/:id', authMiddleware, rbac(['admin', 'super_admin']), hierarchyGuard, updateAgentValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return sendError(res, 400, errors.array()[0].msg);
    }

    try {
        const updated = await updateAgent(req.params.id, req.user.role, req.body);
        return sendSuccess(res, 200, 'Agent updated successfully', updated);
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

router.patch('/agents/:id/status', authMiddleware, rbac(['admin', 'super_admin']), hierarchyGuard, toggleAgentStatusValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return sendError(res, 400, errors.array()[0].msg);
    }

    try {
        const updated = await toggleAgentStatus(req.params.id, req.targetUser.status, req.body.status);
        return sendSuccess(res, 200, `Agent ${req.body.status === 'active' ? 'activated' : 'deactivated'} successfully`, updated);
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;