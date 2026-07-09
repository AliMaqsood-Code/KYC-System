import clientAxios from './clientAxios';

export const clientLoginRequest = async (email, password) => {
    const response = await clientAxios.post('/client-auth/login', { email, password });
    return response.data;
};

export const clientLogoutRequest = async () => {
    const response = await clientAxios.post('/client-auth/logout');
    return response.data;
};

export const clientForgotPasswordRequest = async (email) => {
    const response = await clientAxios.post('/client-auth/forgot-password', { email });
    return response.data;
};

export const clientChangePasswordRequest = async (oldPassword, newPassword, confirmPassword) => {
    const response = await clientAxios.post('/client-auth/change-password', { oldPassword, newPassword, confirmPassword });
    return response.data;
};