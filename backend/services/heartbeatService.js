const pool = require('../config/database');

let isRunning = false;

const markInactiveAgentsOffline = async () => {
    if (isRunning) return;
    isRunning = true;
    try {
        const stale = await pool.query(`
            SELECT user_id FROM agent_current_status
            WHERE last_heartbeat_at < NOW() - INTERVAL '5 minutes'
            AND status != 'offline'
        `);

        if (stale.rows.length === 0) return;

        await pool.query(`
            INSERT INTO agent_availability (user_id, status)
            SELECT user_id, 'offline' FROM agent_current_status
            WHERE last_heartbeat_at < NOW() - INTERVAL '5 minutes'
            AND status != 'offline'
        `);

        await pool.query(`
            UPDATE agent_current_status
            SET
                status = 'offline',
                is_available = false,
                queue_type = NULL,
                last_heartbeat_at = NULL,
                updated_at = NOW()
            WHERE last_heartbeat_at < NOW() - INTERVAL '5 minutes'
            AND status != 'offline'
        `);

    } catch (err) {
        console.error('[Heartbeat Check] Failed:', err.message);
    } finally {
        isRunning = false;
    }
};

const startHeartbeatService = () => {
    console.log('[Heartbeat Service] Started — checking every 60 seconds');
    setInterval(markInactiveAgentsOffline, 60 * 1000);
};

module.exports = { startHeartbeatService };