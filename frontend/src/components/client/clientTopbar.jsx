import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown, LogOut } from 'lucide-react';
import useClientAuthStore from '../../store/clientAuthStore';
import { clientLogoutRequest } from '../../api/client/clientAuth';
import { CLIENT_ROUTES } from '../../config/routes';

const initialsOf = (name = '') =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('');

const ClientTopbar = ({ notificationCount = 0 }) => {
    const navigate = useNavigate();
    const clientUser = useClientAuthStore((state) => state.clientUser);
    const logout = useClientAuthStore((state) => state.logout);
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await clientLogoutRequest();
        } catch {
        } finally {
            logout();
            navigate(CLIENT_ROUTES.clientLogin);
        }
    };

    return (
        <header
            style={{
                height: '64px',
                minHeight: '64px',
                backgroundColor: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 24px',
                borderBottom: '1px solid #E8ECF3',
                fontFamily: "'DM Sans', sans-serif",
            }}
        >
            <div style={{ position: 'relative', width: '360px' }}>
                <Search
                    size={16}
                    strokeWidth={2}
                    color="#9CA3AF"
                    style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                    type="text"
                    placeholder="Search uploads, requests, records..."
                    style={{
                        width: '100%',
                        padding: '9px 14px 9px 38px',
                        borderRadius: '8px',
                        border: '1px solid #E5E7EB',
                        backgroundColor: '#F9FAFB',
                        fontSize: '13.5px',
                        fontFamily: "'DM Sans', sans-serif",
                        outline: 'none',
                        color: '#062252',
                    }}
                />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <button
                    style={{
                        position: 'relative',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#6B7280',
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

                <div style={{ width: '1px', height: '28px', backgroundColor: '#E8ECF3' }} />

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
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ color: '#062252', fontSize: '13.5px', fontWeight: 600, margin: 0, lineHeight: 1.3 }}>
                                {clientUser?.company_name || clientUser?.full_name || 'Client'}
                            </p>
                            <p style={{ color: '#9CA3AF', fontSize: '11.5px', margin: 0, lineHeight: 1.3 }}>
                                Last login: Today
                            </p>
                        </div>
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
                            {initialsOf(clientUser?.full_name) || 'C'}
                        </div>
                        <ChevronDown size={15} strokeWidth={2} color="#9CA3AF" />
                    </button>

                    {menuOpen && (
                        <>
                            <div onClick={() => setMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 10 }} />
                            <div
                                style={{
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
                                }}
                            >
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

export default ClientTopbar;