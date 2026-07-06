import axios from 'axios';
import API_BASE_URL from '../../config/api';
import useClientAuthStore from '../../store/clientAuthStore';
import { CLIENT_ROUTES } from '../../config/routes';

const clientAxios = axios.create({
    baseURL: API_BASE_URL,
    headers:{
        'Content-Type': 'application/json'
    }
});

clientAxios.interceptors.request.use((config) => {
    const token = localStorage.getItem('clientToken');
    if (token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

clientAxios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && localStorage.getItem('clientToken')){
            const store = useClientAuthStore.getState();

            if (store.isLoggingOut) {
                return Promise.reject(error);
            }

            store.setLoggingOut(true);
            store.logout();
            store.setNotification('Your session has expired. Please log in again.', 'warning');
            setTimeout(() => { window.location.href = CLIENT_ROUTES.clientLogin; }, 1500);
            return Promise.reject(error);
        }

        if (!navigator.onLine || !error.response) {
            error.response = { data: { message: 'No internet connection. Please check your network.' } };
            return Promise.reject(error);
        }

        return Promise.reject(error);
    }
);

export default clientAxios;