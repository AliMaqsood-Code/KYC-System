import { useState, useEffect } from 'react';
import InputField from '../../components/ui/inputField';
import Button from '../../components/ui/button';
import Skeleton from '../../components/ui/skeleton';
import useAuthStore from '../../store/authStore';
import allowedEmail from '../../config/allowedEmail';
import { registerAgentRequest } from '../../api/auth';

const RegisterAgent = () => {
    const setNotification = useAuthStore((state) => state.setNotification);

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsReady(true), 220);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const isAllowedEmail = allowedEmail.some((domain) => email.endsWith(domain));
        if (!isAllowedEmail) {
            setNotification(`Email must end with one of: ${allowedEmail.join(', ')}`, 'error');
            return;
        }

        setLoading(true);
        try {
            const res = await registerAgentRequest(fullName, email);
            setNotification(`${res.data.full_name} registered. Credentials sent to company inbox.`, 'success');
            setFullName('');
            setEmail('');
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
                    <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>Register Agent</h2>
                    <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 28px 0' }}>Create a new agent account. Login credentials will be emailed to the company inbox.</p>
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
                    <Skeleton height="46px" radius="6px" />
                </div>
            ) : (
                <form onSubmit={handleSubmit} style={{ backgroundColor: '#ffffff', border: '1px solid #D1D5DB', borderRadius: '10px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <InputField label="Full Name" type="text" placeholder="Ali Khan" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                    <InputField label="Email Address" type="email" placeholder="ali.khan@vaultxglobal.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <Button type="submit" loading={loading}>Register Agent</Button>
                </form>
            )}
        </div>
    );
};

export default RegisterAgent;