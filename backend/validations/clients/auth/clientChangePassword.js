const {body} = require('express-validator');

const clientChangePasswordValidation = [
    body('oldPassword')
        .notEmpty()
        .withMessage('Old password is required'),

    body('newPassword')
        .notEmpty()
        .withMessage('New password is required')
        .isLength({min: 8})
        .withMessage('New password must be at least 8 characters long')
        .matches(/\d/)
        .withMessage('New password must contain at least one digit')
        .custom((value, {req}) =>{
            if (value === req.body.oldPassword){
                throw new Error ('New password must be different from old password');
            }
            return true;
        }),

    body('confirmPassword')
        .notEmpty()
        .withMessage('Confirm password is required')
        .custom((value, {req}) =>{
            if (value !== req.body.newPassword){
                throw new Error ('Confirm password must match new password');
            }
            return true;
        }),
];

module.exports = {clientChangePasswordValidation};