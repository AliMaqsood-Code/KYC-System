const express = require('express');
const router = express.Router();
const {validationResult} = require('express-validator');
const {clientLoginValidation} = require('../../../validations/clients/auth/clientLogin');
const {clientLogin} = require('../../../controllers/clients/auth/clientLogin');
const {comparePassword, tokenHash} = require('../../../utils/hashing');
const {clientCreateSession} = require('../../../controllers/clients/auth/clientCreateSession');
const {clientUpdateLastLogin} = require('../../../controllers/clients/auth/clientUpdateLastLogin');
const {sendSuccess, sendError} = require('../../../utils/responseFormat');
const jwt = require('jsonwebtoken');

router.post('/login', clientLoginValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return sendError(res, 400, errors.array()[0].msg);
    }

    try{
        const user = await clientLogin(req.body.email);
        const isMatch = await comparePassword(req.body.password, user.password_hash);

        if (!isMatch){
            return sendError(res, 401, 'Invalid Credentials');
        }

        const token = jwt.sign(
            {id: user.id, type: 'client'},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRES_IN || '8h'}
        );

        const hashedToken = tokenHash(token);
        const expiresAt = new Date(Date.now() + 8*60*60*1000);

        await Promise.all([
            clientCreateSession(
                user.id,
                hashedToken,
                req.ip,
                req.headers['user-agent'] || 'Unknown',
                expiresAt
            ),
            clientUpdateLastLogin(user.id)
        ]);

        return sendSuccess(res, 200, 'Login successful', {
            token,
            user:{
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                password_reset_required: user.password_reset_required,
            },
        });

    } catch (error){
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;