const pool = require('../../../config/database');

const clientLogout = async (clientId, hashedToken) => {
    await pool.query(
        `UPDATE client_sessions
        SET revoked_at = NOW()
        WHERE client_id = $1
        AND token_hash = $2`,
        [clientId, hashedToken]
    );
};

module.exports = {clientLogout};