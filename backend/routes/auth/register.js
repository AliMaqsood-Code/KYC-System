const express = require('express');
const router = express.Router();
const {validationResult} = require('express-validator');
const {generateValidation, registerValidation} = require('../../validations/auth/register');
const {generateCredentials, registerAgent} = require('../../controllers/auth/register');
const {hashPassword} = require('../../utils/hashing');
const {generatePassword} = require('../../utils/generate');
const authMiddleware = require('../../middlewares/auth');
const rbac = require('../../middlewares/rbac');
const {sendSuccess, sendError} = require('../../utils/responseFormat');

router.post('/register/generate', authMiddleware, rbac('super_admin'), generateValidation, async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return sendError(res, 400, errors.array()[0].msg);
    }

    try{
        const {email} = await generateCredentials(req.body.email);
        const password = generatePassword();

        return sendSuccess( res, 200, 'Credentials generated successfully', {
            full_name: req.body.full_name,
            email,
            password
        });
    } catch (error){
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

router.post('/register', authMiddleware, rbac('super_admin'), registerValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return sendError(res, 400, errors.array()[0].msg);
    }

    try{
        const {full_name, email, password}= req.body;
        const password_hash = await hashPassword(password);
        const newUser = await registerAgent(full_name, email, password_hash, req.user.id);
        return sendSuccess(res, 201, 'Agent registered successfully', newUser);
    } catch(error){
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;