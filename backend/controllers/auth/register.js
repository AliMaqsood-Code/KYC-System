const pool = require('../../config/database');

const generateCredentials = async(email) =>{
    const existing = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        [email]
    );

    if (existing.rows.length > 0){
        const error = new Error('This email is already registered.');
        error.statusCode = 409;
        throw error;
    }

    return {email};
};

const registerAgent = async (full_name, email, password_hash, createdBy) => {
    const existing = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        [email]
    );

    if (existing.rows.length > 0){
        const error = new Error('This email is already registered.');
        error.statusCode = 409;
        throw error;
    }

    const result = await pool.query(
        `INSERT INTO users (full_name, email, password_hash, role, created_by)
        VALUES ($1, $2, $3, 'trainee', $4)
        RETURNING id, full_name, email, role, status, created_at`,
        [full_name, email, password_hash, createdBy]
    );

    return result.rows[0];
};

module.exports = {generateCredentials, registerAgent};