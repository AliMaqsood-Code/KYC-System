const pool = require('../../config/database');

const agentHeartbeat = async (userId) => {
    await pool.query(
        `UPDATE agent_current_status
        SET last_heartbeat_at = NOW()
        WHERE user_id = $1`,
        [userId]
    );
};

module.exports = { agentHeartbeat };