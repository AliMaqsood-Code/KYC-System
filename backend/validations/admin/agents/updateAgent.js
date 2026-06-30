const { body, param } = require('express-validator');
const allowedEmail = require('../../../config/allowedEmail');

const ALLOWED_ROLES = ['admin', 'senior_agent', 'agent', 'trainee'];

const updateAgentValidation = [
    param('id')
        .isUUID()
        .withMessage('Invalid agent id'),
    body('full_name')
        .optional()
        .trim()
        .isLength({ min: 3, max: 255 })
        .withMessage('Full name must be between 3 and 255 characters'),
    body('email')
        .optional()
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage('A valid email address is required')
        .custom((value) => {
            if (!allowedEmail.some((domain) => value.endsWith(domain))) {
                throw new Error(`Email must end with one of: ${allowedEmail.join(', ')}`);
            }
            return true;
        }),
    body('role')
        .optional()
        .isIn(ALLOWED_ROLES)
        .withMessage('Invalid role provided'),
];

module.exports = { updateAgentValidation };