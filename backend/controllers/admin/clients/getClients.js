const pool = require('../../../config/database');
const { parsePagination, paginationMeta } = require('../../../utils/pagination');

const ALLOWED_STATUSES = ['active', 'inactive'];
const ALLOWED_SORT = ['full_name', 'email', 'status', 'last_login_at', 'created_at'];
const ALLOWED_ORDER = ['asc', 'desc'];

const getClients = async (query) => {
    const { page, limit } = parsePagination(query);

    const search = query.search?.trim() || null;
    const statuses = query.status?.split(',').filter(s => ALLOWED_STATUSES.includes(s)) || [];
    const sortBy = ALLOWED_SORT.includes(query.sortBy) ? query.sortBy : 'full_name';
    const order = ALLOWED_ORDER.includes(query.order?.toLowerCase()) ? query.order.toLowerCase() : 'asc';

    const conditions = [];
    const params = [];

    if (search) {
        params.push(`%${search}%`);
        conditions.push(`(c.full_name ILIKE $${params.length} OR c.email ILIKE $${params.length})`);
    }

    if (statuses.length > 0) {
        params.push(statuses);
        conditions.push(`c.status = ANY($${params.length}::text[])`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const countResult = await pool.query(
        `SELECT COUNT(*) FROM clients c ${whereClause}`,
        params
    );
    const total = parseInt(countResult.rows[0].count);

    const offset = (page - 1) * limit;
    params.push(limit, offset);

    const result = await pool.query(
        `SELECT
            c.id,
            c.full_name,
            c.email,
            c.status,
            c.last_login_at,
            c.created_at,
            u.full_name AS created_by_name
        FROM clients c
        LEFT JOIN users u ON u.id = c.created_by
        ${whereClause}
        ORDER BY c.${sortBy} ${order}
        LIMIT $${params.length - 1} OFFSET $${params.length}`,
        params
    );

    return {
        clients: result.rows,
        pagination: paginationMeta(total, page, limit),
    };
};

module.exports = { getClients };