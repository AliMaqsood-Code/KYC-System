import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ToastAlert from './components/ui/toastAlert';
import useAuthStore from './store/authStore';
import useClientAuthStore from './store/clientAuthStore';
import ProtectedRoute from './routes/protectedRoute';
import Login from './pages/auth/login';
import DashboardLayout from './components/dashboard';
import DashboardHome from './pages/dashboardHome';
import RegisterAgent from './pages/admin/registerAgent';
import ChangePassword from './pages/auth/changePassword';
import ForgotPassword from './pages/auth/forgotPassword';
import AllAgents from './pages/admin/allAgents';
import ClientLogin from './pages/client/auth/clientLogin';
import { ANALYTICS_PREFIX } from './config/routes';
import { CLIENT_ROUTES, CLIENT_PREFIX } from './config/routes';
import PageTitleUpdater from './components/pageTitleUpdater';
import RegisterClient from './pages/admin/registerClient';
import AllClients from './pages/admin/allClients';
import ClientForgotPassword from './pages/client/auth/clientForgotPassword';
import ClientProtectedRoute from './routes/clientProtectedRoute';
import ClientDashboardLayout from './components/client/clientDashboardLayout';
import ClientDashboardHome from './pages/client/clientDashboardHome';
import ClientChangePassword from './pages/client/auth/clientChangePassword';

const NotFoundRedirect = () => {
    const location = useLocation();
    const isClientPath = location.pathname.startsWith(CLIENT_PREFIX);
    return <Navigate to={isClientPath ? CLIENT_ROUTES.clientLogin : '/login'} replace />;
};

function App() {
    const notification = useAuthStore((state) => state.notification);
    const clearNotification = useAuthStore((state) => state.clearNotification);

    const clientNotification = useClientAuthStore((state) => state.notification);
    const clearClientNotification = useClientAuthStore((state) => state.clearNotification);

    return (
        <BrowserRouter>
        <PageTitleUpdater />
            {notification && (
                <ToastAlert
                    message={notification.message}
                    type={notification.type}
                    onClose={clearNotification}
                />
            )}
            {clientNotification && (
                <ToastAlert
                    message={clientNotification.message}
                    type={clientNotification.type}
                    onClose={clearClientNotification}
                />
            )}
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path={CLIENT_ROUTES.clientForgotPassword} element={<ClientForgotPassword />} />
                <Route path={ANALYTICS_PREFIX} element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<DashboardHome />} />
                    <Route path="register-agent" element={<RegisterAgent />} />
                    <Route path="change-password" element={<ChangePassword />} />
                    <Route path="agents" element={<AllAgents />} />
                    <Route path="clients" element={<AllClients />} />
                    <Route path="register-client" element={<RegisterClient />} />
                </Route>
                <Route path={CLIENT_PREFIX} element={
                    <ClientProtectedRoute>
                        <ClientDashboardLayout />
                    </ClientProtectedRoute>
                }>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<ClientDashboardHome />} />
                    <Route path="change-password" element={<ClientChangePassword />} />
                </Route>
                <Route path={CLIENT_ROUTES.clientLogin} element={<ClientLogin />} />
                <Route path="*" element={<NotFoundRedirect />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;