import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ShieldCheck, KeyRound } from 'lucide-react';
import InputField from '../../../components/ui/inputField';
import Button from '../../../components/ui/button';
import useClientAuthStore from '../../../store/clientAuthStore';
import { clientForgotPasswordRequest } from '../../../api/client/clientAuth';
import { CLIENT_ROUTES } from '../../../config/routes';
import backgroundImage from '../../../assets/datacenter.jpg';
import logo from '../../../assets/logo2.png';

const ClientForgotPassword = () => {
    const navigate = useNavigate();
    const setNotification = useClientAuthStore((state) => state.setNotification);

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        try {
            await clientForgotPasswordRequest(email);
            setSubmitted(true);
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
                        Your Security Is Our Priority
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '15px', lineHeight: 1.6, maxWidth: '440px', margin: '0 0 36px 0' }}>
                        Every password reset is manually verified through your account administrator before new credentials are issued — no automated resets, no shortcuts.
                    </p>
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

                        {!submitted ? (
                            <>
                                <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>Reset Password</h2>
                                <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 24px 0', lineHeight: 1.6 }}>
                                    Enter the email associated with your client portal account. A new password will be generated and sent to your account administrator.
                                </p>

                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                                    <InputField label="Email Address" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />

                                    <Button type="submit" fullWidth loading={loading}>
                                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                            <KeyRound size={16} strokeWidth={2} />
                                            Reset Password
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
                                        For your security, new credentials are only shared through your administrator, never sent directly to this inbox.
                                    </p>
                                </div>
                            </>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '8px 0' }}>
                                <div style={{ width: '56px', height: '56px', backgroundColor: '#FEF2F2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
                                    <ShieldAlert size={26} color="#DC2626" />
                                </div>
                                <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 700, color: '#062252' }}>Request Sent</h3>
                                <p style={{ margin: '0 0 24px 0', fontSize: '14px', color: '#6B7280', lineHeight: 1.6 }}>
                                    Your password has been reset. Please contact your account administrator to receive your new credentials.
                                </p>
                            </div>
                        )}

                        <div style={{ textAlign: 'center', marginTop: '20px' }}>
                            <a href="#" onClick={(e) => { e.preventDefault(); navigate(CLIENT_ROUTES.clientLogin); }} style={{ color: '#0363DC', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
                                ← Back to Sign In
                            </a>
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

export default ClientForgotPassword;