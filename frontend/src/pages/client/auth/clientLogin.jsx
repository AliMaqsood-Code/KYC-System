import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ScanLine, Globe, Lock } from 'lucide-react';
import InputField from '../../../components/ui/inputField';
import Button from '../../../components/ui/button';
import useClientAuthStore from '../../../store/clientAuthStore';
import { clientLoginRequest } from '../../../api/client/clientAuth';
import { CLIENT_ROUTES } from '../../../config/routes';
import backgroundImage from '../../../assets/datacenter.jpg';
import logo from '../../../assets/logo2.png';

const features = [
    { icon: <ShieldCheck size={16} strokeWidth={2} />, text: 'End-to-end encrypted data processing' },
    { icon: <ScanLine size={16} strokeWidth={2} />, text: 'Real-time KYC & document validation' },
    { icon: <Globe size={16} strokeWidth={2} />, text: 'Global compliance coverage across 180+ jurisdictions' },
    { icon: <Lock size={16} strokeWidth={2} />, text: 'Zero-trust access controls & full audit trail' },
];

const ClientLogin = () => {
    const navigate = useNavigate();
    const login = useClientAuthStore((state) => state.login);
    const setNotification = useClientAuthStore((state) => state.setNotification);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await clientLoginRequest(email, password);
            login(res.data.token, res.data.user);

            if (res.data.user.password_reset_required) {
                navigate(CLIENT_ROUTES.clientChangePassword);
            } else {
                navigate(CLIENT_ROUTES.clientDashboard);
            }
        } catch (err) {
            setNotification(err.response?.data?.message || 'Something went wrong', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', display: 'flex' }}>
            {/* Left Panel */}
            <div style={{
                width: '60%',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '40px 48px',
                overflow: 'hidden',
                backgroundColor: '#04173F',
            }}>
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url(${backgroundImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }} />
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(160deg, rgba(4,23,63,0.92) 0%, rgba(6,34,82,0.96) 100%)',
                }} />

                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
                        <img src={logo} alt="VaultX Global" style={{ height: '36px', width: '36px', borderRadius: '8px' }} />
                        <span style={{ color: '#ffffff', fontSize: '18px', fontWeight: 700 }}>VaultXGlobal</span>
                    </div>

                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '5px 12px',
                        borderRadius: '20px',
                        border: '1px solid rgba(99,155,255,0.4)',
                        backgroundColor: 'rgba(99,155,255,0.08)',
                        marginBottom: '20px',
                    }}>
                        <ShieldCheck size={13} color="#8FB6FF" strokeWidth={2} />
                        <span style={{ color: '#8FB6FF', fontSize: '11.5px', fontWeight: 600, letterSpacing: '0.06em' }}>
                            ISO 27001 · SOC 2 TYPE II
                        </span>
                    </div>

                    <h1 style={{ color: '#ffffff', fontSize: '34px', fontWeight: 700, lineHeight: 1.25, margin: '0 0 16px 0', maxWidth: '440px' }}>
                        Trusted Data Verification for Modern Businesses
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '15px', lineHeight: 1.6, maxWidth: '440px', margin: '0 0 36px 0' }}>
                        Secure KYC, identity verification, document validation, and compliance services built for organizations that depend on accuracy and trust.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        {features.map((feature, index) => (
                            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ color: '#639BFF' }}>{feature.icon}</span>
                                <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14.5px', fontWeight: 500 }}>{feature.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '20px' }}>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', margin: 0 }}>
                        © {new Date().getFullYear()} VaultXGlobal Inc. All rights reserved.
                    </p>
                </div>
            </div>

            {/* Right Panel */}
            <div style={{
                width: '40%',
                backgroundColor: '#F4F5F7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px',
            }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>
                    <div style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #E5E7EB',
                        boxShadow: '0 4px 24px rgba(6,34,82,0.06)',
                        padding: '36px',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
                            <img src={logo} alt="VaultX Global" style={{ height: '34px', width: '34px', borderRadius: '8px' }} />
                            <div>
                                <p style={{ color: '#062252', fontSize: '15px', fontWeight: 700, margin: 0 }}>VaultXGlobal</p>
                                <p style={{ color: '#6B7280', fontSize: '12.5px', margin: 0 }}>Data Verification Center</p>
                            </div>
                        </div>

                        <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>Client Portal Access</h2>
                        <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 24px 0' }}>Enter your credentials to access the secure portal.</p>

                        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                            <InputField label="Email Address" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
                                    <label style={{ color: '#373E48', fontSize: '14px', fontWeight: 500 }}>Password</label>
                                    <a
                                        href="#"
                                        onClick={(e) => { e.preventDefault(); navigate(CLIENT_ROUTES.clientForgotPassword); }}
                                        style={{ color: '#0363DC', fontSize: '13px', fontWeight: 500, textDecoration: 'none' }}
                                    >
                                        Request Password Change
                                    </a>
                                </div>
                                <InputField type="password" placeholder="••••••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                            </div>

                            <Button type="submit" fullWidth loading={loading}>
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    <Lock size={16} strokeWidth={2} />
                                    Sign In
                                </span>
                            </Button>
                        </form>

                        <div style={{
                            marginTop: '20px',
                            display: 'flex',
                            gap: '10px',
                            padding: '12px 14px',
                            backgroundColor: '#F4F5F7',
                            borderRadius: '8px',
                            border: '1px solid #E5E7EB',
                        }}>
                            <ShieldCheck size={16} color="#6B7280" strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
                            <p style={{ color: '#6B7280', fontSize: '12.5px', lineHeight: 1.5, margin: 0 }}>
                                Authorized client access only. All login activity is monitored and protected.
                            </p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', marginTop: '20px' }}>
                        <a href="#" style={{ color: '#6B7280', fontSize: '13px', textDecoration: 'none' }}>Privacy Policy</a>
                        <span style={{ color: '#D1D5DB' }}>·</span>
                        <a href="#" style={{ color: '#6B7280', fontSize: '13px', textDecoration: 'none' }}>Terms of Service</a>
                        <span style={{ color: '#D1D5DB' }}>·</span>
                        <a href="#" style={{ color: '#6B7280', fontSize: '13px', textDecoration: 'none' }}>Support</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientLogin;