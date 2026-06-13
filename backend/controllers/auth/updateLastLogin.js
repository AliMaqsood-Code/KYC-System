const pool = require('../../config/database');

const updateLastLogin = async (userId) =>{
    await pool.query(
        `UPDATE users SET last_login_at = NOW() WHERE id = $1`,
        [userId]
    );
};

module.exports = {updateLastLogin};