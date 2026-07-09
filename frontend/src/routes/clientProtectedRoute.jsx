import { Navigate, useLocation } from 'react-router-dom';
import useClientAuthStore from '../store/clientAuthStore';
import { CLIENT_ROUTES } from '../config/routes';

const ClientProtectedRoute = ({ children }) => {
    const clientToken = useClientAuthStore((state) => state.clientToken);
    const clientUser = useClientAuthStore((state) => state.clientUser);
    const location = useLocation();

    if (!clientToken) {
        return <Navigate to={CLIENT_ROUTES.clientLogin} replace />;
    }

    if (clientUser?.password_reset_required && location.pathname !== CLIENT_ROUTES.clientChangePassword) {
        return <Navigate to={CLIENT_ROUTES.clientChangePassword} replace />;
    }

    return children;
};

export default ClientProtectedRoute;