const {body} = require('express-validator');
const allowedEmail = require('../../config/allowedEmail');

const generateValidation = [
    body('full_name')
        .trim()
        .notEmpty()
        .withMessage('Full name is required')
        .isLength({min: 3, max: 255})
        .withMessage('Full name must be between 3 and 255 characters'),

    body('email')
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage('A valid email address is required')
        .custom((value) =>{
            if (!allowedEmail.some((domain) => value.endsWith(domain))){
                throw new Error(`Email must end with one of: ${allowedEmail.join(', ')}`);
            }
            return true;
        }),
];

const registerValidation = [
    body('full_name')
        .trim()
        .notEmpty()
        .withMessage('Full name is required')
        .isLength({min: 3, max: 255})
        .withMessage('Full name must be between 3 and 255 characters'),

    body('email')
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage('A valid email address is required')
        .custom((value) =>{
            if (!allowedEmail.some((domain) => value.endsWith(domain))){
                throw new Error(`Email must end with one of: ${allowedEmail.join(', ')}`);
            }
            return true;
        }),

    body('password')
        .notEmpty()
        .withMessage('Password is required')
        .isLength({min: 8})
        .withMessage('Password must be at least 8 characters'),
];

module.exports = {generateValidation, registerValidation};