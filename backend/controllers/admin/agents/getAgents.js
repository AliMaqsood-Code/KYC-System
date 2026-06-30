const pool = require('../../../config/database');
const { parsePagination, paginationMeta } = require('../../../utils/pagination');

const ALLOWED_ROLES = ['super_admin', 'admin', 'senior_agent', 'agent', 'trainee'];
const ALLOWED_ACCOUNT_STATUSES = ['active', 'inactive'];
const ALLOWED_AGENT_STATUSES = ['idle', 'break', 'lunch', 'offline'];
const ALLOWED_SORT = ['full_name', 'role', 'status', 'last_login_at', 'created_at', 'status_updated_at'];
const ALLOWED_ORDER = ['asc', 'desc'];

const getAgents = async (query, requesterRole) => {
    const { page, limit } = parsePagination(query);

    const search = query.search?.trim() || null;
    const roles = query.role?.split(',').filter(r => ALLOWED_ROLES.includes(r)) || [];
    const accountStatuses = query.status?.split(',').filter(s => ALLOWED_ACCOUNT_STATUSES.includes(s)) || [];
    const agentStatuses = query.agentStatus?.split(',').filter(s => ALLOWED_AGENT_STATUSES.includes(s)) || [];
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

    if (accountStatuses.length > 0) {
        params.push(accountStatuses);
        conditions.push(`u.status = ANY($${params.length}::text[])`);
    }

    if (agentStatuses.length > 0) {
        params.push(agentStatuses);
        conditions.push(`acs.status = ANY($${params.length}::agent_status_enum[])`);
    }

    const whereClause = `WHERE ${conditions.join(' AND ')}`;

    const countResult = await pool.query(
        `SELECT COUNT(*)
        FROM users u
        LEFT JOIN agent_current_status acs ON acs.user_id = u.id
        ${whereClause}`,
        params
    );
    const total = parseInt(countResult.rows[0].count);

    const offset = (page - 1) * limit;
    params.push(limit, offset);

    const sortColumn = sortBy === 'status_updated_at' ? 'acs.updated_at' : `u.${sortBy}`;

    const orderClause = sortBy === 'status_updated_at'
        ? `CASE WHEN acs.status = 'offline' OR acs.status IS NULL THEN 1 ELSE 0 END, acs.updated_at ${order}`
        : `${sortColumn} ${order}`;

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
        ORDER BY ${orderClause}
        LIMIT $${params.length - 1} OFFSET $${params.length}`,
        params
    );

    return {
        agents: result.rows,
        pagination: paginationMeta(total, page, limit),
    };
};

module.exports = { getAgents };