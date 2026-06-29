import axiosInstance from './axios';

export const updateStatusRequest = async (status) => {
    const response = await axiosInstance.patch('/agent/status', { status });
    return response.data;
};

export const heartbeatRequest = async () => {
    const response = await axiosInstance.post('/agent/heartbeat');
    return response.data;
};