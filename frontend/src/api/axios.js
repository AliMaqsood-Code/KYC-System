import axios from 'axios';
import API_BASE_URL from '../config/api';
import useAuthStore from '../store/authStore';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers:{
        'Content-Type': 'application/json'
    }
});

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && localStorage.getItem('token')){
            const store = useAuthStore.getState();

            if (store.isLoggingOut) {
                return Promise.reject(error);
            }

            store.setLoggingOut(true);
            store.logout();
            store.setNotification('Your session has expired. Please log in again.', 'warning');
            setTimeout(() => { window.location.href = '/login'; }, 1500);
            return Promise.reject(error);
        }

        if (!navigator.onLine || !error.response) {
            error.response = { data: { message: 'No internet connection. Please check your network.' } };
            return Promise.reject(error);
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;