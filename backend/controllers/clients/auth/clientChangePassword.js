const pool = require('../../../config/database');

const getClientUserPasswordHash = async (userId) => {
    const result = await pool.query(
        `SELECT password_hash FROM clients WHERE id = $1`,
        [userId]
    );
    const user = result.rows[0];

    if (!user){
        const error = new Error('Client not found');
        error.statusCode = 404;
        throw error;
    }

    return user.password_hash;
};

const clientUpdatePassword = async (userId, newPasswordHash) => {
    await pool.query(
        `UPDATE clients
        SET password_hash = $1, password_reset_required = false
        WHERE id = $2`,
        [newPasswordHash, userId]
    );
};

module.exports = {getClientUserPasswordHash, clientUpdatePassword};