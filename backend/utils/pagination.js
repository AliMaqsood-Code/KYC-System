const paginate = (query, countQuery, params, countParams, page, limit) => {
    const offset = (page - 1) * limit;
    return { query: `${query} LIMIT $${params.length + 1} OFFSET $${params.length + 2}`, params: [...params, limit, offset], countQuery, countParams };
};

const paginationMeta = (total, page, limit) => {
    const totalPages = Math.ceil(total / limit);
    return {
        total,
        totalPages,
        currentPage: page,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
    };
};

const parsePagination = (query) => {
    const page = Math.max(1, parseInt(query.page) || 1);
    const limit = [10, 20, 50].includes(parseInt(query.limit)) ? parseInt(query.limit) : 20;
    return { page, limit };
};

module.exports = { paginate, paginationMeta, parsePagination };