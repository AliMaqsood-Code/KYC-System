import { Outlet } from 'react-router-dom';
import ClientSidebar from './clientSidebar';
import ClientTopbar from './clientTopbar';

const ClientDashboardLayout = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#F6F8FC' }}>
            <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <ClientSidebar />

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <ClientTopbar notificationCount={3} />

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
        </div>
    );
};

export default ClientDashboardLayout;