const express = require('express');
const router = express.Router();
const { validationResult } = require('express-validator');
const { createClientValidation } = require('../../validations/admin/clients/createClient');
const { toggleClientStatusValidation } = require('../../validations/admin/clients/toggleClientStatus');
const { createClient } = require('../../controllers/admin/clients/createClient');
const { getClients } = require('../../controllers/admin/clients/getClients');
const { toggleClientStatus } = require('../../controllers/admin/clients/toggleClientStatus');
const { hashPassword } = require('../../utils/hashing');
const { generatePassword } = require('../../utils/generate');
const authMiddleware = require('../../middlewares/auth');
const rbac = require('../../middlewares/rbac');
const { sendSuccess, sendError } = require('../../utils/responseFormat');

router.post('/clients', authMiddleware, rbac('super_admin'), createClientValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return sendError(res, 400, errors.array()[0].msg);
    }

    try {
        const { full_name, email } = req.body;
        const password = generatePassword();
        const password_hash = await hashPassword(password);
        const newClient = await createClient(full_name, email, password, password_hash, req.user.id);
        return sendSuccess(res, 201, 'Client account created successfully', newClient);
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

router.get('/clients', authMiddleware, rbac('super_admin'), async (req, res) => {
    try {
        const data = await getClients(req.query);
        return sendSuccess(res, 200, 'Clients fetched successfully', data);
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

router.patch('/clients/:id/status', authMiddleware, rbac('super_admin'), toggleClientStatusValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return sendError(res, 400, errors.array()[0].msg);
    }

    try {
        const updated = await toggleClientStatus(req.params.id, req.body.status);
        return sendSuccess(res, 200, `Client ${req.body.status === 'active' ? 'activated' : 'deactivated'} successfully`, updated);
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;