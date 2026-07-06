const pool = require('../../../config/database');

const toggleClientStatus = async (targetId, newStatus) => {
    const clientResult = await pool.query(
        `SELECT status FROM clients WHERE id = $1`,
        [targetId]
    );

    const client = clientResult.rows[0];

    if (!client) {
        const error = new Error('Client not found.');
        error.statusCode = 404;
        throw error;
    }

    if (client.status === newStatus) {
        const error = new Error(`Client is already ${newStatus}.`);
        error.statusCode = 400;
        throw error;
    }

    const result = await pool.query(
        `UPDATE clients
        SET status = $1, updated_at = NOW()
        WHERE id = $2
        RETURNING id, full_name, email, status`,
        [newStatus, targetId]
    );

    if (newStatus === 'inactive') {
        await pool.query(
            `UPDATE client_sessions
            SET revoked_at = NOW()
            WHERE client_id = $1
            AND revoked_at IS NULL`,
            [targetId]
        );
    }

    return result.rows[0];
};

module.exports = { toggleClientStatus };