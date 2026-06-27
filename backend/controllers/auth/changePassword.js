const pool = require('../../config/database');

const getUserPasswordHash = async (userId) => {
    const result = await pool.query(
        `SELECT password_hash FROM users WHERE id = $1`,
        [userId]
    );
    const user = result.rows[0];

    if (!user){
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }

    return user.password_hash;
};

const updatePassword = async (userId, newPasswordHash) => {
    await pool.query(
        `UPDATE users SET password_hash = $1 WHERE id = $2`,
        [newPasswordHash, userId]
    );

    await pool.query(
        `UPDATE users SET password_reset_required = false WHERE id = $1`,
        [userId]
    )
};

module.exports = {getUserPasswordHash, updatePassword};