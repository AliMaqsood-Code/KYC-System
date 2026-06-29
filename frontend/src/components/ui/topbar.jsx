import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, LogOut } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import { logoutRequest } from '../../api/auth';
import { updateStatusRequest } from '../../api/status';
import useStatusTimer from '../../hooks/useStatusTimer';
import VaultXLogo from './vaultXLogo';

const ROLE_LABELS = {
    super_admin: 'Super Administrator',
    admin: 'Administrator',
    senior_agent: 'Senior Agent',
    agent: 'Agent',
    trainee: 'Trainee',
};

const STATUS_CONFIG = {
    idle:    { label: 'Idle',    color: '#16A34A' },
    lunch:   { label: 'Lunch',   color: '#D97706' },
    break:   { label: 'Break',   color: '#D97706' },
    offline: { label: 'Offline', color: '#6B7280' },
};

const SELECTABLE_STATUSES = ['idle', 'lunch', 'break'];

const initialsOf = (name = '') =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('');

const StatusDot = ({ color }) => (
    <span style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: color,
        display: 'inline-block',
        flexShrink: 0,
    }} />
);

const Topbar = ({ title = 'Dashboard', notificationCount = 0 }) => {
    const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    const agentStatus = useAuthStore((state) => state.agentStatus);
    const setAgentStatus = useAuthStore((state) => state.setAgentStatus);
    const setNotification = useAuthStore((state) => state.setNotification);

    const [menuOpen, setMenuOpen] = useState(false);
    const [statusOpen, setStatusOpen] = useState(false);
    const [statusLoading, setStatusLoading] = useState(false);

    const currentStatus = agentStatus?.status || 'offline';
    const currentConfig = STATUS_CONFIG[currentStatus] || STATUS_CONFIG.offline;
    const { display: statusTimer, elapsed: statusElapsed } = useStatusTimer(agentStatus?.updated_at);

    const STATUS_LIMITS = { break: 15 * 60, lunch: 30 * 60 };
    const isOverLimit = STATUS_LIMITS[currentStatus] && statusElapsed >= STATUS_LIMITS[currentStatus];

    const handleStatusChange = async (status) => {
        if (status === currentStatus || statusLoading) return;
        setStatusLoading(true);
        setStatusOpen(false);
        try {
            const res = await updateStatusRequest(status);
            setAgentStatus(res.data.agentStatus);
            setNotification(`Status updated to ${STATUS_CONFIG[status].label}`, 'success');
        } catch (err) {
            setNotification(err.response?.data?.message || 'Failed to update status. Please try again.', 'error');
        } finally {
            setStatusLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await logoutRequest();
        } catch {
            // even if the API call fails, clear local session
        } finally {
            logout();
            navigate('/login');
        }
    };

    return (
        <header
            style={{
                height: '64px',
                minHeight: '64px',
                backgroundColor: '#062252',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 24px',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                fontFamily: "'DM Sans', sans-serif",
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <VaultXLogo compact />
                <div style={{ width: '1px', height: '28px', backgroundColor: 'rgba(255,255,255,0.12)' }} />
                <h1 style={{ color: '#ffffff', fontSize: '16px', fontWeight: 600, margin: 0 }}>
                    {title}
                </h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>

                {/* Status Selector */}
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={() => setStatusOpen((prev) => !prev)}
                        disabled={statusLoading}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '7px',
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '20px',
                            padding: '5px 12px',
                            cursor: statusLoading ? 'not-allowed' : 'pointer',
                            opacity: statusLoading ? 0.6 : 1,
                        }}
                    >
                        <StatusDot color={currentConfig.color} />
                        <span style={{ color: '#ffffff', fontSize: '12.5px', fontWeight: 500 }}>
                            {currentConfig.label}
                        </span>

                        <span style={{
                            color: isOverLimit ? '#F87171' : 'rgba(255,255,255,0.45)',
                            fontSize: '11px',
                            fontWeight: isOverLimit ? 600 : 400,
                            transition: 'color 0.3s ease',
                        }}>
                            {statusTimer}
                        </span>
                        <ChevronDown size={13} strokeWidth={2} color="rgba(255,255,255,0.6)" />
                    </button>

                    {statusOpen && (
                        <>
                            <div
                                onClick={() => setStatusOpen(false)}
                                style={{ position: 'fixed', inset: 0, zIndex: 10 }}
                            />
                            <div style={{
                                position: 'absolute',
                                top: 'calc(100% + 8px)',
                                right: 0,
                                backgroundColor: '#ffffff',
                                borderRadius: '10px',
                                border: '1px solid #E5E7EB',
                                boxShadow: '0 12px 32px rgba(6,34,82,0.16), 0 2px 8px rgba(6,34,82,0.06)',
                                minWidth: '150px',
                                overflow: 'hidden',
                                zIndex: 20,
                                padding: '6px',
                            }}>
                                {SELECTABLE_STATUSES.map((key) => {
                                    const config = STATUS_CONFIG[key];
                                    return (
                                        <button
                                            key={key}
                                            onClick={() => handleStatusChange(key)}
                                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F9FAFB')}
                                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = currentStatus === key ? '#F0F9FF' : 'transparent')}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                width: '100%',
                                                padding: '9px 12px',
                                                background: currentStatus === key ? '#F0F9FF' : 'transparent',
                                                border: 'none',
                                                borderRadius: '6px',
                                                cursor: 'pointer',
                                                fontSize: '13px',
                                                fontWeight: currentStatus === key ? 600 : 500,
                                                color: '#062252',
                                                fontFamily: "'DM Sans', sans-serif",
                                                textAlign: 'left',
                                            }}
                                        >
                                            <StatusDot color={config.color} />
                                            {config.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    )}
                </div>

                {/* Bell */}
                <button
                    style={{
                        position: 'relative',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'rgba(255,255,255,0.8)',
                        display: 'flex',
                        alignItems: 'center',
                        padding: '6px',
                    }}
                >
                    <Bell size={19} strokeWidth={2} />
                    {notificationCount > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '2px',
                            right: '2px',
                            backgroundColor: '#DC2626',
                            color: '#ffffff',
                            fontSize: '10px',
                            fontWeight: 700,
                            borderRadius: '999px',
                            minWidth: '15px',
                            height: '15px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '0 3px',
                        }}>
                            {notificationCount}
                        </span>
                    )}
                </button>

                <div style={{ width: '1px', height: '28px', backgroundColor: 'rgba(255,255,255,0.12)' }} />

                {/* User Menu */}
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '4px 6px',
                        }}
                    >
                        <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            backgroundColor: '#0363DC',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '13px',
                            fontWeight: 700,
                            flexShrink: 0,
                        }}>
                            {initialsOf(user?.full_name) || 'U'}
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <p style={{ color: '#ffffff', fontSize: '13.5px', fontWeight: 600, margin: 0, lineHeight: 1.3 }}>
                                {user?.full_name || 'User'}
                            </p>
                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11.5px', margin: 0, lineHeight: 1.3 }}>
                                {ROLE_LABELS[user?.role] || user?.role}
                            </p>
                        </div>
                        <ChevronDown size={15} strokeWidth={2} color="rgba(255,255,255,0.6)" />
                    </button>

                    {menuOpen && (
                        <>
                            <div
                                onClick={() => setMenuOpen(false)}
                                style={{ position: 'fixed', inset: 0, zIndex: 10 }}
                            />
                            <div style={{
                                position: 'absolute',
                                top: 'calc(100% + 10px)',
                                right: 0,
                                backgroundColor: '#ffffff',
                                borderRadius: '10px',
                                border: '1px solid #E5E7EB',
                                boxShadow: '0 12px 32px rgba(6,34,82,0.16), 0 2px 8px rgba(6,34,82,0.06)',
                                minWidth: '190px',
                                overflow: 'hidden',
                                zIndex: 20,
                                padding: '6px',
                            }}>
                                <button
                                    onClick={handleLogout}
                                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#FEF2F2')}
                                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        width: '100%',
                                        padding: '10px 12px',
                                        background: 'none',
                                        border: 'none',
                                        borderRadius: '6px',
                                        cursor: 'pointer',
                                        color: '#DC2626',
                                        fontSize: '13.5px',
                                        fontWeight: 600,
                                        fontFamily: "'DM Sans', sans-serif",
                                        textAlign: 'left',
                                        transition: 'background-color 0.15s ease',
                                    }}
                                >
                                    <LogOut size={16} strokeWidth={2} />
                                    Log Out
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Topbar;