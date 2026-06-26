const express = require('express');
const router = express.Router();
const { validationResult } = require('express-validator');
const { forgotPasswordValidation } = require('../../validations/auth/forgotPassword');
const { forgotPassword } = require('../../controllers/auth/forgotPassword');
const { hashPassword } = require('../../utils/hashing');
const { generatePassword } = require('../../utils/generate');
const { sendSuccess, sendError } = require('../../utils/responseFormat');

router.post('/forgot-password', forgotPasswordValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return sendError(res, 400, errors.array()[0].msg);
    }

    try {
        const { email } = req.body;
        const plainPassword = generatePassword();
        const newPasswordHash = await hashPassword(plainPassword);
        await forgotPassword(email, plainPassword, newPasswordHash);
        return sendSuccess(res, 200, 'Password reset successful. The new password has been sent to your administrator.');
    } catch (error) {
        return sendError(res, error.statusCode || 500, error.message || 'Server error');
    }
});

module.exports = router;