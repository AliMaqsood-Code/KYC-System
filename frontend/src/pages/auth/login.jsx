import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScanLine, Clock, FileText } from 'lucide-react';
import InputField from '../../components/ui/inputField';
import Button from '../../components/ui/button';
import FeatureItem from '../../components/ui/featureItem';
import ToastAlert from '../../components/ui/toastAlert';
import VaultXLogo from '../../components/ui/vaultXLogo';
import useAuthStore from '../../store/authStore';
import useToast from '../../hooks/useToast';
import allowedEmail from '../../config/allowedEmail';
import { loginRequest } from '../../api/auth';
import { ROUTES } from '../../config/routes';

const features = [
    {
        icon: <ScanLine size={17} strokeWidth={2} />,
        title: 'AI-Assisted OCR',
        description: 'Automated extraction with high accuracy',
    },
    {
        icon: <Clock size={17} strokeWidth={2} />,
        title: 'Real-time Review',
        description: 'Live document verification workflow',
    },
    {
        icon: <FileText size={17} strokeWidth={2} />,
        title: 'Audit Trail',
        description: 'Full session & decision logging',
    },
];

const Login = () => {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const setAgentStatus = useAuthStore((state) => state.setAgentStatus);
    const { toast, showToast, hideToast } = useToast();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        const isAllowedEmail = allowedEmail.some((domain) => email.endsWith(domain));
        if (!isAllowedEmail) {
            showToast(`Email must end with one of: ${allowedEmail.join(', ')}`, 'error');
            return;
        }

        setLoading(true);
        try {
            const res = await loginRequest(email, password);
            login(res.data.token, res.data.user);
            setAgentStatus(res.data.agentStatus);

            if (res.data.user.password_reset_required) {
                navigate(ROUTES.changePassword);
            } else {
                navigate(ROUTES.dashboard);
            }
        } catch (err) {
            showToast(err.response?.data?.message || 'Something went wrong');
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
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path
                            d={'M 0 20 L 20 0'}
                            fill="none"
                            stroke="rgba(255,255,255,0.15)"
                            strokeWidth="0.5"
                        />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Toast */}
            {toast && (
                <ToastAlert
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}

            {/* Card */}
            <div style={{
                display: 'flex',
                width: '100%',
                maxWidth: '900px',
                minHeight: '580px',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)',
                position: 'relative',
                zIndex: 1,
            }}>

                {/* Left Panel */}
                <div style={{
                    width: '45%',
                    background: 'linear-gradient(145deg, #0363DC 0%, #0451b8 100%)',
                    padding: '40px 36px',
                    display: 'flex',
                    flexDirection: 'column',
                }}>
                    <VaultXLogo />

                    <div style={{ marginTop: '40px', marginBottom: '10px' }}>
                        <h1 style={{
                            color: '#ffffff',
                            fontSize: '34px',
                            fontWeight: 700,
                            lineHeight: 1.2,
                            margin: 0,
                            letterSpacing: '-0.3px',
                        }}>
                            Verify with<br />Confidence
                        </h1>
                    </div>

                    <p style={{
                        color: 'rgba(255,255,255,0.6)',
                        fontSize: '15px',
                        margin: '0 0 40px 0',
                    }}>
                        Secure. Accurate. Compliant.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
                        {features.map((feature, index) => (
                            <FeatureItem
                                key={index}
                                icon={feature.icon}
                                title={feature.title}
                                description={feature.description}
                            />
                        ))}
                    </div>

                    <p style={{
                        color: 'rgba(255,255,255,0.35)',
                        fontSize: '12px',
                        margin: '40px 0 0 0',
                    }}>
                        © {new Date().getFullYear()} VaultX Global. All rights reserved.
                    </p>
                </div>

                {/* Right Panel */}
                <div style={{
                    width: '55%',
                    backgroundColor: '#ffffff',
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                }}>
                    <div style={{ marginBottom: '32px' }}>
                        <h2 style={{
                            color: '#062252',
                            fontSize: '26px',
                            fontWeight: 700,
                            margin: '0 0 6px 0',
                            letterSpacing: '-0.2px',
                        }}>
                            Agent Sign In
                        </h2>
                        <p style={{
                            color: '#6B7280',
                            fontSize: '15px',
                            margin: 0,
                        }}>
                            Internal verification portal access
                        </p>
                    </div>

                    <form
                        onSubmit={handleLogin}
                        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
                    >
                        <InputField
                            label="Email Address"
                            type="email"
                            placeholder="agent@vaultxglobal.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <InputField
                            label="Password"
                            type="password"
                            placeholder="••••••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            loading={loading}
                        >
                            Sign In
                        </Button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '16px' }}>
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); navigate(ROUTES.forgotPassword); }}
                            style={{
                                color: '#0363DC',
                                fontSize: '14px',
                                fontWeight: 500,
                                textDecoration: 'none',
                            }}
                        >
                            Forgot your password?
                        </a>
                    </div>

                    <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
                        <div style={{
                            height: '1px',
                            backgroundColor: '#E5E7EB',
                            marginBottom: '16px',
                        }} />
                        <p style={{
                            color: '#6B7280',
                            fontSize: '12.5px',
                            textAlign: 'center',
                            margin: 0,
                        }}>
                            Authorized personnel only. All sessions are logged.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;