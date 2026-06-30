import {create} from 'zustand';

const useAuthStore = create((set) => ({
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user')) || null,
    agentStatus: JSON.parse(localStorage.getItem('agentStatus')) || null,
    notification: null,
    isLoggingOut: false,

    setNotification: (message, type = 'error') => set({ notification: { message, type } }),
    clearNotification: () => set({ notification: null }),

    login: (token, user) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        set({ token, user });
    },

    setAgentStatus: (agentStatus) => {
        localStorage.setItem('agentStatus', JSON.stringify(agentStatus));
        set({ agentStatus });
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('agentStatus');
        set({ token: null, user: null, agentStatus: null, isLoggingOut: false });
    },

    setLoggingOut: (val) => set({ isLoggingOut: val }),

    clearPasswordReset: () => {
        set((state) => {
            const updatedUser = { ...state.user, password_reset_required: false };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return { user: updatedUser };
        });
    },
}));

export default useAuthStore;