export const ANALYTICS_PREFIX = '/analytics';

export const ROUTES = {
    login: '/login',
    dashboard: `${ANALYTICS_PREFIX}/dashboard`,
    registerAgent: `${ANALYTICS_PREFIX}/register-agent`,
    changePassword: `${ANALYTICS_PREFIX}/change-password`,
    forgotPassword: '/forgot-password',
    allAgents: `${ANALYTICS_PREFIX}/agents`,
};