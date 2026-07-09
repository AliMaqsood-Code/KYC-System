import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../../../components/ui/inputField';
import Button from '../../../components/ui/button';
import Skeleton from '../../../components/ui/skeleton';
import useAuthStore from '../../../store/clientAuthStore';
import { clientChangePasswordRequest } from '../../../api/client/clientAuth';
import { CLIENT_ROUTES } from '../../../config/routes';

const ClientChangePassword = () => {
    const navigate = useNavigate();
    const user = useAuthStore((state) => state.clientUser);
    const clearPasswordReset = useAuthStore((state) => state.clearPasswordReset);
    const setNotification = useAuthStore((state) => state.setNotification);

    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsReady(true), 220);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            setNotification('Confirm password must match new password', 'error');
            return;
        }
        setLoading(true);
        try {
            await clientChangePasswordRequest(oldPassword, newPassword, confirmPassword);
            setNotification('Password changed successfully', 'success');
            setOldPassword('');
            setNewPassword('');
            setConfirmPassword('');

            if (user?.password_reset_required) {
                clearPasswordReset();
                setTimeout(() => navigate(CLIENT_ROUTES.clientDashboard), 1000);
            }
        } catch (err) {
            setNotification(err.response?.data?.message || 'Something went wrong', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '480px' }}>
            {!isReady ? (
                <>
                    <Skeleton width="180px" height="22px" style={{ marginBottom: '8px' }} />
                    <Skeleton width="320px" height="14px" style={{ marginBottom: '28px' }} />
                </>
            ) : (
                <>
                    <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>Change Password</h2>
                    <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 28px 0' }}>Enter your old password and choose a new one.</p>
                </>
            )}

            {!isReady ? (
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #D1D5DB', borderRadius: '10px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                        <Skeleton width="90px" height="13px" />
                        <Skeleton height="46px" radius="6px" />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                        <Skeleton width="110px" height="13px" />
                        <Skeleton height="46px" radius="6px" />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                        <Skeleton width="130px" height="13px" />
                        <Skeleton height="46px" radius="6px" />
                    </div>
                    <Skeleton height="46px" radius="6px" />
                </div>
            ) : (
                <form onSubmit={handleSubmit} style={{ backgroundColor: '#ffffff', border: '1px solid #D1D5DB', borderRadius: '10px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <InputField label="Old Password" type="password" placeholder="Enter old password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
                    <InputField label="New Password" type="password" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                    <InputField label="Confirm Password" type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                    <Button type="submit" loading={loading}>Change Password</Button>
                </form>
            )}
        </div>
    );
};

export default ClientChangePassword;