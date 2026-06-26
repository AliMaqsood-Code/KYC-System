import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import InputField from '../../components/ui/inputField';
import Button from '../../components/ui/button';
import ToastAlert from '../../components/ui/toastAlert';
import VaultXLogo from '../../components/ui/vaultXLogo';
import useToast from '../../hooks/useToast';
import allowedEmail from '../../config/allowedEmail';
import { forgotPasswordRequest } from '../../api/auth';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const isAllowedEmail = allowedEmail.some((domain) => email.endsWith(domain));
        if (!isAllowedEmail) {
            showToast(`Email must end with one of: ${allowedEmail.join(', ')}`, 'error');
            return;
        }

        setLoading(true);
        try {
            await forgotPasswordRequest(email);
            setSubmitted(true);
        } catch (err) {
            showToast(err.response?.data?.message || 'Something went wrong', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            fontFamily: "'DM Sans', sans-serif",
            backgroundColor: '#062252',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            position: 'relative',
            overflow: 'hidden',
        }}>

            {/* Diagonal lines background */}
            <svg
                style={{
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '100%', height: '100%',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d={'M 0 20 L 20 0'} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {toast && (
                <ToastAlert message={toast.message} type={toast.type} onClose={hideToast} />
            )}

            {/* Card */}
            <div style={{
                width: '100%',
                maxWidth: '440px',
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)',
                position: 'relative',
                zIndex: 1,
            }}>

                {/* Header */}
                <div style={{
                    backgroundColor: '#062252',
                    padding: '24px 32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <VaultXLogo />
                </div>

                {/* Body */}
                <div style={{ padding: '36px 32px' }}>
                    {!submitted ? (
                        <>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                <ShieldAlert size={22} color="#DC2626" />
                                <h2 style={{
                                    margin: 0,
                                    fontSize: '20px',
                                    fontWeight: 700,
                                    color: '#062252',
                                }}>
                                    Reset Password
                                </h2>
                            </div>
                            <p style={{
                                margin: '0 0 28px 0',
                                fontSize: '14px',
                                color: '#6B7280',
                                lineHeight: 1.6,
                            }}>
                                Enter your account email below. A new password will be generated and sent to your administrator.
                            </p>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <InputField
                                    label="Email Address"
                                    type="email"
                                    placeholder="agent@vaultxglobal.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <Button type="submit" fullWidth loading={loading}>
                                    Reset Password
                                </Button>
                            </form>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '12px 0' }}>
                            <div style={{
                                width: '56px', height: '56px',
                                backgroundColor: '#FEF2F2',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px auto',
                            }}>
                                <ShieldAlert size={26} color="#DC2626" />
                            </div>
                            <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 700, color: '#062252' }}>
                                Request Sent
                            </h3>
                            <p style={{ margin: '0 0 28px 0', fontSize: '14px', color: '#6B7280', lineHeight: 1.6 }}>
                                Your password has been reset. Contact your administrator to receive your new credentials.
                            </p>
                        </div>
                    )}

                    <div style={{ textAlign: 'center', marginTop: submitted ? '0' : '20px' }}>
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); navigate('/login'); }}
                            style={{ color: '#0363DC', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}
                        >
                            ← Back to Sign In
                        </a>
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    backgroundColor: '#F4F5F7',
                    padding: '14px 32px',
                    textAlign: 'center',
                    borderTop: '1px solid #E5E7EB',
                }}>
                    <p style={{ margin: 0, fontSize: '12px', color: '#6B7280' }}>
                        Authorized personnel only. All sessions are logged.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;