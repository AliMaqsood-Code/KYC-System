import {create} from 'zustand';

const useAuthStore = create((set) => ({
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user')) || null,
    notification: null,

    setNotification: (message, type = 'error') => set({ notification: { message, type } }),
    clearNotification: () => set({ notification: null }),

    login: (token, user) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        set({token, user});
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({token: null, user: null});
    },

    clearPasswordReset: () => {
        set((state) => {
            const updatedUser = { ...state.user, password_reset_required: false };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return { user: updatedUser };
        });
    },
}));

export default useAuthStore;