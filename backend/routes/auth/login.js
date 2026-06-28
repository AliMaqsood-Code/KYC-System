const express = require('express');
const router = express.Router();
const {validationResult} = require('express-validator');
const {loginValidation} = require('../../validations/auth/login');
const {Login} = require('../../controllers/auth/login');
const {comparePassword, tokenHash} = require('../../utils/hashing');
const {createSession} = require('../../controllers/auth/createSession');
const {updateLastLogin} = require('../../controllers/auth/updateLastLogin');
const {initAgentStatus} = require('../../controllers/agentStatus/loginStatus');
const {sendSuccess, sendError} = require('../../utils/responseFormat');
const jwt = require('jsonwebtoken');

router.post('/login', loginValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return sendError(res, 400, errors.array()[0].msg);
    }

    try{
        const user = await Login(req.body.email);
        const isMatch = await comparePassword(req.body.password, user.password_hash);

        if (!isMatch){
            return sendError(res, 401, 'Invalid Credentials');
        }

        const token = jwt.sign(
            {id: user.id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRES_IN || '8h'}
        );

        const hashedToken = tokenHash(token);
        const expiresAt = new Date(Date.now() + 8*60*60*1000 );

        const [, , agentStatus] = await Promise.all([
            createSession(
                user.id,
                hashedToken,
                req.ip,
                req.headers['user-agent'] || 'Unknown',
                expiresAt
            ),
            updateLastLogin(user.id),
            initAgentStatus(user.id)
        ]);

        return sendSuccess(res, 200, 'Login successful',{
            token,
            user:{
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role,
                password_reset_required: user.password_reset_required,
            },
            agentStatus
        });

    } catch (error){
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;