import axiosInstance from './axios';

export const loginRequest = async (email, password) => {
    const response = await axiosInstance.post('/auth/login', { email, password });
    return response.data;
};

export const logoutRequest = async () => {
    const response = await axiosInstance.post('/auth/logout');
    return response.data;
};

export const registerAgentRequest = async (full_name, email) => {
    const response = await axiosInstance.post('/auth/register', { full_name, email });
    return response.data;
};

export const changePasswordRequest = async (oldPassword, newPassword, confirmPassword) => {
    const response = await axiosInstance.post('/auth/change-password', { oldPassword, newPassword, confirmPassword });
    return response.data;
};

export const forgotPasswordRequest = async (email) => {
    const response = await axiosInstance.post('/auth/forgot-password', { email });
    return response.data;
};