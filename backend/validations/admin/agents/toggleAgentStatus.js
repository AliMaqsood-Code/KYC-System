const { body, param } = require('express-validator');

const toggleAgentStatusValidation = [
    param('id')
        .isUUID()
        .withMessage('Invalid agent id'),
    body('status')
        .notEmpty()
        .withMessage('Status is required')
        .isIn(['active', 'inactive'])
        .withMessage('Status must be either active or inactive'),
];

module.exports = { toggleAgentStatusValidation };