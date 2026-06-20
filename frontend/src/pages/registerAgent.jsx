import { useState } from 'react';
import InputField from '../components/ui/inputField';
import Button from '../components/ui/button';
import ToastAlert from '../components/ui/toastAlert';
import useToast from '../hooks/useToast';
import { registerAgentRequest } from '../api/register';

const RegisterAgent = () => {
    const { toast, showToast, hideToast } = useToast();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await registerAgentRequest(fullName, email);
            showToast(`${res.data.full_name} registered. Credentials sent to company inbox.`, 'success');
            setFullName('');
            setEmail('');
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

            <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>
                Register Agent
            </h2>
            <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 28px 0' }}>
                Create a new agent account. Login credentials will be emailed to the company inbox.
            </p>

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
                    label="Full Name"
                    type="text"
                    placeholder="Ali Khan"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                />
                <InputField
                    label="Email Address"
                    type="email"
                    placeholder="ali.khan@vaultxglobal.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Button type="submit" loading={loading}>
                    Register Agent
                </Button>
            </form>
        </div>
    );
};

export default RegisterAgent;