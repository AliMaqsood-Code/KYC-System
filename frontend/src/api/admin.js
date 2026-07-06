import axiosInstance from './axios';

export const getAgentsRequest = async (params) => {
    const response = await axiosInstance.get('/admin/agents', { params });
    return response.data;
};

export const updateAgentRequest = async (id, payload) => {
    const response = await axiosInstance.patch(`/admin/agents/${id}`, payload);
    return response.data;
};

export const toggleAgentStatusRequest = async (id, status) => {
    const response = await axiosInstance.patch(`/admin/agents/${id}/status`, { status });
    return response.data;
};

export const createClientRequest = async (full_name, email) => {
    const response = await axiosInstance.post('/admin/clients', { full_name, email });
    return response.data;
};

export const getClientsRequest = async (params) => {
    const response = await axiosInstance.get('/admin/clients', { params });
    return response.data;
};

export const toggleClientStatusRequest = async (id, status) => {
    const response = await axiosInstance.patch(`/admin/clients/${id}/status`, { status });
    return response.data;
};