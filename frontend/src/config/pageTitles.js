import { ROUTES, CLIENT_ROUTES } from './routes';

const APP_NAME = 'VaultX Global';

export const PAGE_TITLES = {
    [ROUTES.login]: 'Sign In',
    [ROUTES.forgotPassword]: 'Forgot Password',
    [ROUTES.dashboard]: 'Dashboard',
    [ROUTES.registerAgent]: 'Register Agent',
    [ROUTES.changePassword]: 'Change Password',
    [ROUTES.allAgents]: 'Agents',
    [ROUTES.registerClient]: 'Register Client',
    [ROUTES.allClients]: 'Clients',

    [CLIENT_ROUTES.clientLogin]: 'Sign In',
    [CLIENT_ROUTES.clientDashboard]: 'Client Dashboard',
    [CLIENT_ROUTES.clientChangePassword]: 'Change Password',
    [CLIENT_ROUTES.clientForgotPassword]: 'Reset Password',
};

export const getPageTitle = (pathname) => {
    const title = PAGE_TITLES[pathname];
    return title ? `${title} | ${APP_NAME}` : APP_NAME;
};