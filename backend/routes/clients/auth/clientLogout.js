const express = require('express');
const router = express.Router();
const { clientLogout } = require('../../../controllers/clients/auth/clientLogout');
const { tokenHash } = require('../../../utils/hashing');
const { sendSuccess, sendError } = require('../../../utils/responseFormat');
const clientAuthMiddleware = require('../../../middlewares/clientAuth');

router.post('/logout', clientAuthMiddleware, async (req, res) => {
    try {
        const token = req.headers['authorization'].split(' ')[1];
        const hashedToken = tokenHash(token);

        await clientLogout(req.client.id, hashedToken);

        return sendSuccess(res, 200, 'Logged out successfully');
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;