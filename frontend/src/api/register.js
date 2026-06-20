import axiosInstance from './axios';

export const registerAgentRequest = async (full_name, email) => {
    const response = await axiosInstance.post('/auth/register', { full_name, email });
    return response.data;
};