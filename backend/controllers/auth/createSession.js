const pool = require('../../config/database');

const createSession = async (userId, tokenHash, ip, userAgent, expiresAt) =>{
    await pool.query(
        `INSERT INTO user_sessions (user_id, token_hash, ip_address, user_agent, expires_at)
        VALUES($1, $2, $3, $4, $5)`,
        [userId, tokenHash, ip, userAgent, expiresAt]
    );
};

module.exports = {createSession};