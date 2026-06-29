import { useState, useEffect } from 'react';

const formatElapsed = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    if (h > 0) {
        return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const useStatusTimer = (updatedAt) => {
    const getElapsed = () => {
        if (!updatedAt) return 0;
        return Math.max(0, Math.floor((Date.now() - new Date(updatedAt).getTime()) / 1000));
    };

    const [elapsed, setElapsed] = useState(getElapsed);

    useEffect(() => {
        if (!updatedAt) {
            setElapsed(0);
            return;
        }

        setElapsed(getElapsed());

        const id = setInterval(() => {
            setElapsed(getElapsed());
        }, 1000);

        return () => clearInterval(id);
    }, [updatedAt]);

    return { display: formatElapsed(elapsed), elapsed };
};

export default useStatusTimer;