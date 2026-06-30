import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ToastAlert from './components/ui/toastAlert';
import useAuthStore from './store/authStore';
import ProtectedRoute from './routes/protectedRoute';
import Login from './pages/auth/login';
import DashboardLayout from './components/dashboard';
import DashboardHome from './pages/dashboardHome';
import RegisterAgent from './pages/auth/registerAgent';
import ChangePassword from './pages/auth/changePassword';
import ForgotPassword from './pages/auth/forgotPassword';
import AllAgents from './pages/admin/allAgents';
import { ANALYTICS_PREFIX } from './config/routes';

function App() {
    const notification = useAuthStore((state) => state.notification);
    const clearNotification = useAuthStore((state) => state.clearNotification);

    return (
        <BrowserRouter>
            {notification && (
                <ToastAlert
                    message={notification.message}
                    type={notification.type}
                    onClose={clearNotification}
                />
            )}
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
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
                </Route>
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;