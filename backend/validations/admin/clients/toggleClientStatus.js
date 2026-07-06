const { body, param } = require('express-validator');

const toggleClientStatusValidation = [
    param('id')
        .isUUID()
        .withMessage('Invalid client id'),
    body('status')
        .notEmpty()
        .withMessage('Status is required')
        .isIn(['active', 'inactive'])
        .withMessage('Status must be either active or inactive'),
];

module.exports = { toggleClientStatusValidation };