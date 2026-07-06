const pool = require('../../../config/database');

const clientCreateSession = async (clientId, tokenHash, ip, userAgent, expiresAt) =>{
    await pool.query(
        `INSERT INTO client_sessions (client_id, token_hash, ip_address, user_agent, expires_at)
        VALUES($1, $2, $3, $4, $5)`,
        [clientId, tokenHash, ip, userAgent, expiresAt]
    );
};

module.exports = {clientCreateSession};