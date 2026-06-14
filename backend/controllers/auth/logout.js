const pool = require('../../config/database');

const logout = async (userId, hashedToken) => {
    await pool.query(
        `UPDATE user_sessions
        SET revoked_at = NOW()
        WHERE user_id = $1
        AND token_hash = $2`,
        [userId, hashedToken]
    );
};

module.exports = {logout};