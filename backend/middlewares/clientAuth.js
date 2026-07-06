const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const {tokenHash} = require('../utils/hashing');
const {sendError} = require('../utils/responseFormat');

const clientAuthMiddleware = async (req, res, next) => {
    try{
        const authHeader = req.headers['authorization'];
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return sendError(res, 401, 'Access denied. No token provided.');
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.type !== 'client'){
            return sendError(res, 401, 'Invalid token. Please login again.');
        }

        const hashedToken = tokenHash(token);
        const result = await pool.query(
            `SELECT s.*, c.status as client_status
            FROM client_sessions s
            JOIN clients c ON c.id = s.client_id
            WHERE s.token_hash = $1
            AND s.revoked_at IS NULL
            AND s.expires_at > NOW()`,
            [hashedToken]
        );

        if (result.rows.length === 0){
            return sendError(res, 401, 'Session expired or revoked. Please login again.');
        }

        if (result.rows[0].client_status !== 'active') {
            return sendError(res, 401, 'Your account has been deactivated. Please contact support.');
        }

        req.client = decoded;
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

module.exports = clientAuthMiddleware;