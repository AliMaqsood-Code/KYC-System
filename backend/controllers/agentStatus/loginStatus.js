const pool = require('../../config/database');

const initAgentStatus = async (userId) => {
    await pool.query(
        `INSERT INTO agent_current_status (user_id, status, is_available)
        VALUES ($1, 'idle', false)
        ON CONFLICT (user_id) DO UPDATE SET status = 'idle', is_available = false, updated_at = NOW()`,
        [userId]
    );

    await pool.query(
        `INSERT INTO agent_availability (user_id, status)
        VALUES ($1, 'idle')`,
        [userId]
    );

    const result = await pool.query(
        `SELECT status, is_available, updated_at 
        FROM agent_current_status 
        WHERE user_id = $1`,
        [userId]
    );

    return result.rows[0];
};

module.exports = { initAgentStatus };