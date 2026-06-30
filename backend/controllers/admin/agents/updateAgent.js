const pool = require('../../../config/database');

const ROLE_RANK = {
    super_admin: 4,
    admin: 3,
    senior_agent: 2,
    agent: 1,
    trainee: 0,
};

const updateAgent = async (targetId, requesterRole, { full_name, email, role }) => {
    if (role && ROLE_RANK[requesterRole] <= ROLE_RANK[role]) {
        const error = new Error('You cannot assign a role equal to or higher than your own.');
        error.statusCode = 403;
        throw error;
    }

    if (email) {
        const existing = await pool.query(
            `SELECT id FROM users WHERE email = $1 AND id != $2`,
            [email, targetId]
        );
        if (existing.rows.length > 0) {
            const error = new Error('Email already in use by another account.');
            error.statusCode = 409;
            throw error;
        }
    }

    const fields = [];
    const params = [];

    if (full_name) {
        params.push(full_name);
        fields.push(`full_name = $${params.length}`);
    }
    if (email) {
        params.push(email);
        fields.push(`email = $${params.length}`);
    }
    if (role) {
        params.push(role);
        fields.push(`role = $${params.length}`);
    }

    if (fields.length === 0) {
        const error = new Error('No fields provided to update.');
        error.statusCode = 400;
        throw error;
    }

    params.push(targetId);

    const result = await pool.query(
        `UPDATE users
        SET ${fields.join(', ')}, updated_at = NOW()
        WHERE id = $${params.length}
        RETURNING id, full_name, email, role, status`,
        params
    );

    return result.rows[0];
};

module.exports = { updateAgent };