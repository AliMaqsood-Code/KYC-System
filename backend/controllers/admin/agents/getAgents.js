const pool = require('../../../config/database');
const { parsePagination, paginationMeta } = require('../../../utils/pagination');

const ALLOWED_ROLES = ['super_admin', 'admin', 'senior_agent', 'agent', 'trainee'];
const ALLOWED_STATUSES = ['active', 'inactive'];
const ALLOWED_SORT = ['full_name', 'role', 'status', 'last_login_at', 'created_at'];
const ALLOWED_ORDER = ['asc', 'desc'];

const getAgents = async (query, requesterRole) => {
    const { page, limit } = parsePagination(query);

    const search = query.search?.trim() || null;
    const roles = query.role?.split(',').filter(r => ALLOWED_ROLES.includes(r)) || [];
    const statuses = query.status?.split(',').filter(s => ALLOWED_STATUSES.includes(s)) || [];
    const sortBy = ALLOWED_SORT.includes(query.sortBy) ? query.sortBy : 'full_name';
    const order = ALLOWED_ORDER.includes(query.order?.toLowerCase()) ? query.order.toLowerCase() : 'asc';

    const visibleRoles = requesterRole === 'super_admin'
        ? ['admin', 'senior_agent', 'agent', 'trainee']
        : ['senior_agent', 'agent', 'trainee'];

    const conditions = [`u.role = ANY($1::text[])`];
    const params = [visibleRoles];

    if (search) {
        params.push(`%${search}%`);
        conditions.push(`(u.full_name ILIKE $${params.length} OR u.email ILIKE $${params.length})`);
    }

    if (roles.length > 0) {
        const filtered = roles.filter(r => visibleRoles.includes(r));
        if (filtered.length > 0) {
            params.push(filtered);
            conditions.push(`u.role = ANY($${params.length}::text[])`);
        }
    }

    if (statuses.length > 0) {
        params.push(statuses);
        conditions.push(`u.status = ANY($${params.length}::text[])`);
    }

    const whereClause = `WHERE ${conditions.join(' AND ')}`;

    const countResult = await pool.query(
        `SELECT COUNT(*) FROM users u ${whereClause}`,
        params
    );
    const total = parseInt(countResult.rows[0].count);

    const offset = (page - 1) * limit;
    params.push(limit, offset);

    const result = await pool.query(
        `SELECT
            u.id,
            u.full_name,
            u.email,
            u.role,
            u.status,
            u.last_login_at,
            u.created_at,
            acs.status AS agent_status,
            acs.is_available,
            acs.updated_at AS status_updated_at
        FROM users u
        LEFT JOIN agent_current_status acs ON acs.user_id = u.id
        ${whereClause}
        ORDER BY u.${sortBy} ${order}
        LIMIT $${params.length - 1} OFFSET $${params.length}`,
        params
    );

    return {
        agents: result.rows,
        pagination: paginationMeta(total, page, limit),
    };
};

module.exports = { getAgents };