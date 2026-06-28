import axiosInstance from './axios';

export const updateStatusRequest = async (status) => {
    const response = await axiosInstance.patch('/agent/status', { status });
    return response.data;
};