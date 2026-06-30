const pool = require('../config/database');
const { sendError } = require('../utils/responseFormat');

const ROLE_RANK = {
    super_admin: 4,
    admin: 3,
    senior_agent: 2,
    agent: 1,
    trainee: 0,
};

const hierarchyGuard = async (req, res, next) => {
    try {
        const requesterId = req.user.id;
        const requesterRole = req.user.role;
        const targetId = req.params.id;

        if (requesterId === targetId) {
            return sendError(res, 403, 'You cannot perform this action on your own account.');
        }

        const result = await pool.query(
            `SELECT role FROM users WHERE id = $1`,
            [targetId]
        );

        if (result.rows.length === 0) {
            return sendError(res, 404, 'User not found.');
        }

        const targetRole = result.rows[0].role;

        if (ROLE_RANK[requesterRole] <= ROLE_RANK[targetRole]) {
            return sendError(res, 403, 'You do not have permission to perform this action on this user.');
        }

        req.targetUser = result.rows[0];
        next();

    } catch (error) {
        next(error);
    }
};

module.exports = hierarchyGuard;