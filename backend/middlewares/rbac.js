const {sendError} = require('../utils/responseFormat');

const rbac = (roles) =>{
    const allowed = Array.isArray(roles) ? roles: [roles];

    return (req, res, next) =>{
        if (!req.user || !req.user.role){
            return sendError(res, 401, 'Unauthorized. Please login.');
        }

        if (!allowed.includes(req.user.role)){
            return sendError(res, 403, 'Forbidden. You do not have permission to access this resource.');
        }

        next();
    };
};

module.exports = rbac;