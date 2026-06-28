const pool = require('../../config/database');

const logoutAgentStatus = async (userId) => {
    await pool.query(
        `UPDATE agent_current_status
        SET status = 'offline', is_available = false, queue_type = NULL, updated_at = NOW()
        WHERE user_id = $1`,
        [userId]
    );

    await pool.query(
        `INSERT INTO agent_availability (user_id, status)
        VALUES ($1, 'offline')`,
        [userId]
    );
};

module.exports = { logoutAgentStatus };