import { Outlet } from 'react-router-dom';
import Sidebar from './ui/sidebar';
import Topbar from './ui/topbar';
import useAuthStore from '../store/authStore';
import useHeartbeat from '../hooks/useHeartbeat';
import useActivityMonitor from '../hooks/useActivityMonitor';

const DashboardLayout = () => {
    const token = useAuthStore((state) => state.token);
    const isAuthenticated = !!token;

    useHeartbeat(isAuthenticated);
    useActivityMonitor(isAuthenticated);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#F4F5F7' }}>
            <Topbar title="Dashboard" />

            <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <Sidebar />

                <main
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '28px',
                        fontFamily: "'DM Sans', sans-serif",
                    }}
                >
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;