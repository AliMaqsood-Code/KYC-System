export const ANALYTICS_PREFIX = '/analytics';
export const CLIENT_PREFIX = '/client-portal';

export const ROUTES = {
    login: '/login',
    dashboard: `${ANALYTICS_PREFIX}/dashboard`,
    registerAgent: `${ANALYTICS_PREFIX}/register-agent`,
    changePassword: `${ANALYTICS_PREFIX}/change-password`,
    forgotPassword: '/forgot-password',
    allAgents: `${ANALYTICS_PREFIX}/agents`,
    registerClient: `${ANALYTICS_PREFIX}/register-client`,
    allClients: `${ANALYTICS_PREFIX}/clients`,
};

export const CLIENT_ROUTES = {
    clientLogin: `${CLIENT_PREFIX}/login`,
    clientDashboard: `${CLIENT_PREFIX}/dashboard`,
    clientChangePassword: `${CLIENT_PREFIX}/change-password`,
    clientForgotPassword: `${CLIENT_PREFIX}/forgot-password`,
}