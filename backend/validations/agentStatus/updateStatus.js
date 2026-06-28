const { body } = require('express-validator');

const updateStatusValidation = [
    body('status')
        .notEmpty().withMessage('Status is required')
        .isIn(['idle', 'lunch', 'break'])
        .withMessage('Invalid status. Must be one of: idle, lunch, break')
];

module.exports = { updateStatusValidation };