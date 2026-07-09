import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutGrid,
    UploadCloud,
    History,
    ClipboardList,
    CircleCheck,
    BarChart3,
    Bell,
    Settings,
    HelpCircle,
    ChevronRight,
    ChevronDown,
} from 'lucide-react';
import { CLIENT_ROUTES } from '../../config/routes';
import VaultXLogo from '../ui/vaultXLogo';

const NAV_GROUPS = [
    {
        label: 'MAIN',
        items: [
            { label: 'Dashboard', icon: LayoutGrid, path: CLIENT_ROUTES.clientDashboard },
            { label: 'New Verification Upload', icon: UploadCloud },
            { label: 'Upload History', icon: History },
            { label: 'Verification Requests', icon: ClipboardList },
            { label: 'Completed Verifications', icon: CircleCheck },
            { label: 'Reports', icon: BarChart3 },
        ],
    },
    {
        label: 'ACCOUNT',
        items: [
            { label: 'Notifications', icon: Bell },
            {
                label: 'Account Settings',
                icon: Settings,
                children: [
                    { label: 'Change Password', path: CLIENT_ROUTES.clientChangePassword },
                ],
            },
            { label: 'Help & Support', icon: HelpCircle },
        ],
    },
];

const ClientSidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [openGroups, setOpenGroups] = useState({});

    const toggleGroup = (label) => {
        setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    const isActive = (path) => path && location.pathname === path;

    return (
        <aside
            style={{
                width: '260px',
                minWidth: '260px',
                height: '100%',
                backgroundColor: '#062252',
                display: 'flex',
                flexDirection: 'column',
                fontFamily: "'DM Sans', sans-serif",
                borderRight: '1px solid rgba(255,255,255,0.06)',
            }}
        >
            <div style={{ padding: '20px 20px 16px' }}>
                <VaultXLogo />
            </div>

            <nav
                className="sidebar-scroll"
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '4px 12px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                }}
            >
                {NAV_GROUPS.map((group) => (
                    <div key={group.label}>
                        <p
                            style={{
                                color: 'rgba(255,255,255,0.35)',
                                fontSize: '11px',
                                fontWeight: 700,
                                letterSpacing: '0.08em',
                                margin: '0 0 8px 12px',
                            }}
                        >
                            {group.label}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const hasChildren = !!item.children;
                                const isOpen = openGroups[item.label];
                                const active = isActive(item.path);
                                const disabled = !item.path && !hasChildren;

                                return (
                                    <div key={item.label}>
                                        <button
                                            onClick={() =>
                                                hasChildren
                                                    ? toggleGroup(item.label)
                                                    : item.path && navigate(item.path)
                                            }
                                            disabled={disabled}
                                            title={disabled ? 'Coming soon' : undefined}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                width: '100%',
                                                padding: '9px 12px',
                                                borderRadius: '8px',
                                                border: 'none',
                                                cursor: disabled ? 'default' : 'pointer',
                                                backgroundColor: active ? '#0363DC' : 'transparent',
                                                color: active
                                                    ? '#ffffff'
                                                    : disabled
                                                        ? 'rgba(255,255,255,0.32)'
                                                        : 'rgba(255,255,255,0.75)',
                                                fontSize: '14px',
                                                fontWeight: 500,
                                                fontFamily: "'DM Sans', sans-serif",
                                                textAlign: 'left',
                                                transition: 'background-color 0.15s ease, color 0.15s ease',
                                            }}
                                            onMouseEnter={(e) => {
                                                if (!active && !disabled) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)';
                                            }}
                                            onMouseLeave={(e) => {
                                                if (!active && !disabled) e.currentTarget.style.backgroundColor = 'transparent';
                                            }}
                                        >
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <Icon size={17} strokeWidth={2} />
                                                {item.label}
                                            </span>
                                            {hasChildren && (
                                                isOpen
                                                    ? <ChevronDown size={15} strokeWidth={2} />
                                                    : <ChevronRight size={15} strokeWidth={2} />
                                            )}
                                        </button>

                                        {hasChildren && isOpen && (
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '2px',
                                                    marginTop: '2px',
                                                    paddingLeft: '29px',
                                                }}
                                            >
                                                {item.children.map((child) => {
                                                    const childActive = isActive(child.path);
                                                    return (
                                                        <button
                                                            key={child.label}
                                                            onClick={() => child.path && navigate(child.path)}
                                                            style={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                width: '100%',
                                                                padding: '8px 12px',
                                                                borderRadius: '6px',
                                                                border: 'none',
                                                                cursor: child.path ? 'pointer' : 'default',
                                                                backgroundColor: childActive
                                                                    ? 'rgba(255,255,255,0.08)'
                                                                    : 'transparent',
                                                                color: childActive
                                                                    ? '#ffffff'
                                                                    : 'rgba(255,255,255,0.55)',
                                                                fontSize: '13.5px',
                                                                fontWeight: 500,
                                                                fontFamily: "'DM Sans', sans-serif",
                                                                textAlign: 'left',
                                                            }}
                                                        >
                                                            {child.label}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>
        </aside>
    );
};

export default ClientSidebar;