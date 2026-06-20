import { useState, useEffect } from 'react';
import Skeleton from '../components/ui/skeleton';

const DashboardHome = () => {
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsReady(true), 220);
        return () => clearTimeout(timer);
    }, []);

    if (!isReady) {
        return (
            <div>
                <Skeleton width="160px" height="22px" style={{ marginBottom: '8px' }} />
                <Skeleton width="280px" height="14px" />
            </div>
        );
    }

    return (
        <>
            <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>
                Welcome back
            </h2>
            <p style={{ color: '#6B7280', fontSize: '14px', margin: 0 }}>
                Overview of system operations and performance
            </p>
        </>
    );
};

export default DashboardHome;