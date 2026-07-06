const express = require('express');
const router = express.Router();
const {validationResult} = require('express-validator');
const {clientChangePasswordValidation} = require('../../../validations/clients/auth/clientChangePassword');
const {getClientUserPasswordHash, clientUpdatePassword} = require('../../../controllers/clients/auth/clientChangePassword');
const {comparePassword, hashPassword} = require('../../../utils/hashing');
const {sendError, sendSuccess} = require('../../../utils/responseFormat');
const clientAuthMiddleware = require('../../../middlewares/clientAuth');

router.post('/change-password', clientAuthMiddleware, clientChangePasswordValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return sendError(res, 400, errors.array()[0].msg);
    }

    try{
        const {oldPassword, newPassword} = req.body;
        const currentHash = await getClientUserPasswordHash(req.client.id);
        const isMatch = await comparePassword(oldPassword, currentHash);
        if (!isMatch){
            return sendError(res, 401, 'Old password is incorrect');
        }

        const newPasswordHash = await hashPassword(newPassword);
        await clientUpdatePassword(req.client.id, newPasswordHash);
        
        return sendSuccess(res, 200, 'Password changed successfully');
    } catch (error){
        return sendError(res, error.statusCode || 500, error.message || 'Server error');
    }

});

module.exports = router;