const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const {tokenHash} = require('../utils/hashing');
const {sendError} = require('../utils/responseFormat');

const authMiddleware = async (req, res, next) => {
    try{
        const authHeader = req.headers['authorization'];
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return sendError(res, 401, 'Access denied. No token provided.');
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const hashedToken = tokenHash(token);
        const result = await pool.query(
            `SELECT * FROM user_sessions
            WHERE token_hash = $1
            AND revoked_at is NULL
            AND expires_at > NOW()`,
            [hashedToken]
        );

        if (result.rows.length === 0){
            return sendError(res, 401, 'Session expired or revoked. Please login again.');
        }

        req.user = decoded;
        next();

    } catch (error){
        if (error.name === 'JsonWebTokenError'){
            return sendError(res, 401, 'Invalid token. Please login again.');
        }

        if (error.name === 'TokenExpiredError'){
            return sendError(res, 401, 'Token expired. Please login again.');
        }

        next(error);
    }
};

module.exports = authMiddleware;