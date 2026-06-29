import { useEffect, useRef } from 'react';
import { logoutRequest } from '../api/auth';
import useAuthStore from '../store/authStore';

const INACTIVE_LIMIT = 10 * 60 * 1000;  // 10 minutes
const WARNING_AT    =  9 * 60 * 1000;   //  9 minutes
const EVENTS        = ['mousemove', 'keydown', 'mousedown', 'touchstart'];

const useActivityMonitor = (isAuthenticated) => {
    const timerRef   = useRef(null);
    const warningRef = useRef(null);
    const warnedRef  = useRef(false);

    const logout     = useAuthStore((state) => state.logout);
    const setNotification = useAuthStore((state) => state.setNotification);

    const clearTimers = () => {
        if (timerRef.current)   clearTimeout(timerRef.current);
        if (warningRef.current) clearTimeout(warningRef.current);
    };

    const handleAutoLogout = async () => {
        clearTimers();
        try {
            await logoutRequest();
        } catch {
            // clear local session regardless
        } finally {
            logout();
            setNotification('You were logged out due to inactivity.', 'warning');
            setTimeout(() => { window.location.href = '/login'; }, 1500);
        }
    };

    const resetTimers = () => {
        clearTimers();
        warnedRef.current = false;

        // warning at 9 min
        warningRef.current = setTimeout(() => {
            warnedRef.current = true;
            setNotification('You will be logged out in 1 minute due to inactivity.', 'warning');
        }, WARNING_AT);

        // auto logout at 10 min
        timerRef.current = setTimeout(() => {
            handleAutoLogout();
        }, INACTIVE_LIMIT);
    };

    useEffect(() => {
        if (!isAuthenticated) return;

        resetTimers();

        EVENTS.forEach((e) => window.addEventListener(e, resetTimers, { passive: true }));

        return () => {
            clearTimers();
            EVENTS.forEach((e) => window.removeEventListener(e, resetTimers));
        };
    }, [isAuthenticated]);
};

export default useActivityMonitor;