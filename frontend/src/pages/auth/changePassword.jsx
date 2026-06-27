import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../../components/ui/inputField';
import Button from '../../components/ui/button';
import ToastAlert from '../../components/ui/toastAlert';
import Skeleton from '../../components/ui/skeleton';
import useToast from '../../hooks/useToast';
import useAuthStore from '../../store/authStore';
import { changePasswordRequest } from '../../api/auth';
import { ROUTES } from '../../config/routes';

const ChangePassword = () => {
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();
    const user = useAuthStore((state) => state.user);
    const clearPasswordReset = useAuthStore((state) => state.clearPasswordReset);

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
            showToast('Confirm password must match new password', 'error');
            return;
        }
        setLoading(true);
        try {
            await changePasswordRequest(oldPassword, newPassword, confirmPassword);
            showToast('Password changed successfully', 'success');
            setOldPassword('');
            setNewPassword('');
            setConfirmPassword('');

            if (user?.password_reset_required) {
                clearPasswordReset();
                setTimeout(() => navigate(ROUTES.dashboard), 1000);
            }
        } catch (err) {
            showToast(err.response?.data?.message || 'Something went wrong', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '480px' }}>
            {toast && (
                <ToastAlert
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}

            {!isReady ? (
                <>
                    <Skeleton width="180px" height="22px" style={{ marginBottom: '8px' }} />
                    <Skeleton width="320px" height="14px" style={{ marginBottom: '28px' }} />
                </>
            ) : (
                <>
                    <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>
                        Change Password
                    </h2>
                    <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 28px 0' }}>
                        Enter your old password and choose a new one.
                    </p>
                </>
            )}

            {!isReady ? (
                <div style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #D1D5DB',
                    borderRadius: '10px',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                }}>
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
                <form
                    onSubmit={handleSubmit}
                    style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #D1D5DB',
                        borderRadius: '10px',
                        padding: '28px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '20px',
                    }}
                >
                    <InputField
                        label="Old Password"
                        type="password"
                        placeholder="Enter old password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                    />
                    <InputField
                        label="New Password"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <InputField
                        label="Confirm Password"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />

                    <Button type="submit" loading={loading}>
                        Change Password
                    </Button>
                </form>
            )}
        </div>
    );
};

export default ChangePassword;