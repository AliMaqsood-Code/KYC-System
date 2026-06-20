import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, LogOut } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import { logoutRequest } from '../../api/auth';
import VaultXLogo from './vaultXLogo';

const ROLE_LABELS = {
    super_admin: 'Super Administrator',
    admin: 'Administrator',
    senior_agent: 'Senior Agent',
    agent: 'Agent',
    trainee: 'Trainee',
};

const initialsOf = (name = '') =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('');

const Topbar = ({ title = 'Dashboard', notificationCount = 0 }) => {
    const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    const [menuOpen, setMenuOpen] = useState(false);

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
                <h1
                    style={{
                        color: '#ffffff',
                        fontSize: '16px',
                        fontWeight: 600,
                        margin: 0,
                    }}
                >
                    {title}
                </h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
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
                        <span
                            style={{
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
                            }}
                        >
                            {notificationCount}
                        </span>
                    )}
                </button>

                <div style={{ width: '1px', height: '28px', backgroundColor: 'rgba(255,255,255,0.12)' }} />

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
                        <div
                            style={{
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
                            }}
                        >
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
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 'calc(100% + 8px)',
                                    right: 0,
                                    backgroundColor: '#ffffff',
                                    borderRadius: '8px',
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
                                    minWidth: '180px',
                                    overflow: 'hidden',
                                    zIndex: 20,
                                }}
                            >
                                <button
                                    onClick={handleLogout}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '9px',
                                        width: '100%',
                                        padding: '11px 14px',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        color: '#DC2626',
                                        fontSize: '13.5px',
                                        fontWeight: 500,
                                        fontFamily: "'DM Sans', sans-serif",
                                        textAlign: 'left',
                                    }}
                                >
                                    <LogOut size={15} strokeWidth={2} />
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