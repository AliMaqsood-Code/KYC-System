import {create} from 'zustand';

const useClientAuthStore = create((set) => ({
    clientToken: localStorage.getItem('clientToken') || null,
    clientUser: JSON.parse(localStorage.getItem('clientUser')) || null,
    notification: null,
    isLoggingOut: false,

    setNotification: (message, type = 'error') => set({ notification: { message, type } }),
    clearNotification: () => set({ notification: null }),

    login: (clientToken, clientUser) => {
        localStorage.setItem('clientToken', clientToken);
        localStorage.setItem('clientUser', JSON.stringify(clientUser));
        set({ clientToken, clientUser });
    },

    logout: () => {
        localStorage.removeItem('clientToken');
        localStorage.removeItem('clientUser');
        set({ clientToken: null, clientUser: null, isLoggingOut: false });
    },

    setLoggingOut: (val) => set({ isLoggingOut: val }),

    clearPasswordReset: () => {
        set((state) => {
            const updatedUser = { ...state.clientUser, password_reset_required: false };
            localStorage.setItem('clientUser', JSON.stringify(updatedUser));
            return { clientUser: updatedUser };
        });
    },
}));

export default useClientAuthStore;