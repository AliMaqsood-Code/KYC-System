const pool = require('../../config/database');

const updateAgentStatus = async (userId, status) => {
    const isAvailable = false;

    await pool.query(
        `UPDATE agent_current_status
        SET status = $1, is_available = $2, updated_at = NOW()
        WHERE user_id = $3`,
        [status, isAvailable, userId]
    );

    await pool.query(
        `INSERT INTO agent_availability (user_id, status)
        VALUES ($1, $2)`,
        [userId, status]
    );

    const result = await pool.query(
        `SELECT status, is_available, queue_type, updated_at
        FROM agent_current_status
        WHERE user_id = $1`,
        [userId]
    );

    return result.rows[0];
};

module.exports = { updateAgentStatus };