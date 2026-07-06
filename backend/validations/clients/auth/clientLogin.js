const {body} = require('express-validator');

const clientLoginValidation = [
    body('email')
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage('Please provide a valid email address'),
    body('password')
        .notEmpty()
        .withMessage('Password is required')
]

module.exports = {clientLoginValidation}