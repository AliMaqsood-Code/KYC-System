const pool = require('../../../config/database');

const clientUpdateLastLogin = async (userId) =>{
    await pool.query(
        `UPDATE clients SET last_login_at = NOW() WHERE id = $1`,
        [userId]
    );
};

module.exports = {clientUpdateLastLogin};