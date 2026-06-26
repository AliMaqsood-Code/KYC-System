const { body } = require('express-validator');
const allowedEmail = require('../../config/allowedEmail');

const forgotPasswordValidation = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required.')
        .isEmail().withMessage('Invalid email format.')
        .custom((value) => {
            const isAllowed = allowedEmail.some(domain => value.endsWith(domain));
            if (!isAllowed) throw new Error('Email domain is not allowed.');
            return true;
        })
];

module.exports = { forgotPasswordValidation };