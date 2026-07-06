const { body } = require('express-validator');

const clientForgotPasswordValidation = [
    body('email')
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage('A valid email address is required'),
];

module.exports = { clientForgotPasswordValidation };