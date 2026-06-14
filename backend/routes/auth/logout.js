const express = require('express');
const router = express.Router();
const {logout} = require('../../controllers/auth/logout');
const {tokenHash} = require('../../utils/hashing');
const {sendSuccess, sendError} = require('../../utils/responseFormat');
const authMiddleware = require('../../middlewares/auth');

router.post('/logout', authMiddleware, async (req,res) =>{
    try{
        const token = req.headers['authorization'].split(' ')[1];
        const hashedToken = tokenHash(token);

        await logout(req.user.id, hashedToken);
        return sendSuccess(res, 200, 'Logged out successfully');
    } catch (error){
        return sendError(res, error.statusCode || 500, error.message || 'Server Error');
    }
});

module.exports = router;