import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import InputField from '../ui/inputField';
import Button from '../ui/button';
import useAuthStore from '../../store/authStore';
import { updateAgentRequest } from '../../api/admin';

const ROLE_LABELS = {
    admin: 'Administrator',
    senior_agent: 'Senior Agent',
    agent: 'Agent',
    trainee: 'Trainee',
};

const ROLE_RANK = {
    super_admin: 4,
    admin: 3,
    senior_agent: 2,
    agent: 1,
    trainee: 0,
};

const EditAgentModal = ({ open, agent, onClose, onSuccess }) => {
    const setNotification = useAuthStore((state) => state.setNotification);
    const requesterRole = useAuthStore((state) => state.user?.role);

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (agent) {
            setFullName(agent.full_name || '');
            setEmail(agent.email || '');
            setRole(agent.role || '');
        }
    }, [agent]);

    if (!open || !agent) return null;

    const assignableRoles = Object.keys(ROLE_LABELS).filter(
        (r) => ROLE_RANK[requesterRole] > ROLE_RANK[r]
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {};
            if (fullName !== agent.full_name) payload.full_name = fullName;
            if (email !== agent.email) payload.email = email;
            if (role !== agent.role) payload.role = role;

            if (Object.keys(payload).length === 0) {
                setNotification('No changes to save.', 'warning');
                setLoading(false);
                return;
            }

            const res = await updateAgentRequest(agent.id, payload);
            setNotification('Agent updated successfully', 'success');
            onSuccess(res.data);
            onClose();
        } catch (err) {
            setNotification(err.response?.data?.message || 'Something went wrong', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(6, 34, 82, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
                fontFamily: "'DM Sans', sans-serif",
            }}
            onClick={onClose}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '28px',
                    width: '420px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <h3 style={{ color: '#062252', fontSize: '18px', fontWeight: 700, margin: 0 }}>
                        Edit Agent
                    </h3>
                    <button
                        onClick={onClose}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: '4px' }}
                    >
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <InputField label="Full Name" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                    <InputField label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                        <label style={{ color: '#373E48', fontSize: '14px', fontWeight: 500 }}>Role</label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            style={{
                                width: '100%',
                                height: '46px',
                                backgroundColor: '#F4F5F7',
                                border: '1.5px solid #D1D5DB',
                                borderRadius: '6px',
                                padding: '0 14px',
                                fontSize: '15px',
                                color: '#062252',
                                outline: 'none',
                                fontFamily: "'DM Sans', sans-serif",
                                cursor: 'pointer',
                            }}
                        >
                            {assignableRoles.map((r) => (
                                <option key={r} value={r}>{ROLE_LABELS[r]}</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
                        <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
                            Cancel
                        </Button>
                        <Button type="submit" loading={loading}>
                            Save Changes
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditAgentModal;