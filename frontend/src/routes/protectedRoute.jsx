import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { ROUTES } from '../config/routes';

const ProtectedRoute = ({ children }) => {
    const token = useAuthStore((state) => state.token);
    const user = useAuthStore((state) => state.user);
    const location = useLocation();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (user?.password_reset_required && location.pathname !== ROUTES.changePassword) {
        return <Navigate to={ROUTES.changePassword} replace />;
    }

    return children;
};

export default ProtectedRoute;