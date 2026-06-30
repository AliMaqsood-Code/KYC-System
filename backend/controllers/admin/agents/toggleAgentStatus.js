const pool = require('../../../config/database');

const toggleAgentStatus = async (targetId, currentStatus, newStatus) => {
    if (currentStatus === newStatus) {
        const error = new Error(`Agent is already ${newStatus}.`);
        error.statusCode = 400;
        throw error;
    }

    const result = await pool.query(
        `UPDATE users
        SET status = $1, updated_at = NOW()
        WHERE id = $2
        RETURNING id, full_name, email, role, status`,
        [newStatus, targetId]
    );

    if (newStatus === 'inactive') {
        await pool.query(
            `UPDATE user_sessions
            SET revoked_at = NOW()
            WHERE user_id = $1
            AND revoked_at IS NULL`,
            [targetId]
        );

        const statusUpdate = await pool.query(
            `UPDATE agent_current_status
            SET status = 'offline', is_available = false, queue_type = NULL, last_heartbeat_at = NULL, updated_at = NOW()
            WHERE user_id = $1
            AND status != 'offline'
            RETURNING user_id`,
            [targetId]
        );

        if (statusUpdate.rows.length > 0) {
            await pool.query(
                `INSERT INTO agent_availability (user_id, status)
                VALUES ($1, 'offline')`,
                [targetId]
            );
        }
    }

    return result.rows[0];
};

module.exports = { toggleAgentStatus };