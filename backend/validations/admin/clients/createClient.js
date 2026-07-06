const { body } = require('express-validator');

const createClientValidation = [
    body('full_name')
        .trim()
        .notEmpty()
        .withMessage('Full name is required')
        .isLength({ min: 3, max: 255 })
        .withMessage('Full name must be between 3 and 255 characters'),

    body('email')
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage('A valid email address is required'),
];

module.exports = { createClientValidation };