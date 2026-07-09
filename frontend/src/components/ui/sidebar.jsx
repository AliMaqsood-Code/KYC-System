import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutGrid,
    Users,
    ShieldCheck,
    UsersRound,
    ScrollText,
    FileText,
    Radio,
    ClipboardCheck,
    Repeat,
    Search,
    BadgeCheck,
    BarChart3,
    TrendingUp,
    FileSearch,
    Settings,
    Plug,
    Terminal,
    ChevronRight,
    ChevronDown,
    UserPlus,
    Building2,
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import { ROUTES } from '../../config/routes';

const NAV_GROUPS = [
    {
        label: 'MANAGEMENT',
        items: [
            {
                label: 'Users & Roles',
                icon: Users,
                roles: ['super_admin', 'admin'],
                children: [
                    {
                        label: 'Register Agent',
                        path: ROUTES.registerAgent,
                        roles: ['super_admin'],
                    },
                    { label: 'All Agents', path: ROUTES.allAgents, roles: ['super_admin', 'admin'] },
                ],
            },
            { label: 'Permissions', icon: ShieldCheck, roles: ['super_admin'] },
            { label: 'Teams', icon: UsersRound, roles: ['super_admin', 'admin'] },
            { label: 'Activity Logs', icon: ScrollText, roles: ['super_admin', 'admin'] },
        ],
    },
    {
        label: 'CLIENTS',
        items: [
            { label: 'Register Client', icon: UserPlus, path: ROUTES.registerClient, roles: ['super_admin'] },
            { label: 'All Clients', icon: Building2, path: ROUTES.allClients, roles: ['super_admin'] },
        ],
    },
    {
        label: 'OPERATIONS',
        items: [
            { label: 'Document Overview', icon: FileText },
            { label: 'Live Queue', icon: Radio },
            { label: 'Review Queue', icon: ClipboardCheck },
            { label: 'Reassign Cases', icon: Repeat, roles: ['super_admin', 'admin', 'senior_agent'] },
            { label: 'Case Search', icon: Search },
        ],
    },
    {
        label: 'QUALITY & REPORTS',
        items: [
            { label: 'Quality Control', icon: BadgeCheck, roles: ['super_admin', 'admin', 'senior_agent'] },
            { label: 'Accuracy Reports', icon: BarChart3, roles: ['super_admin', 'admin'] },
            { label: 'Productivity Reports', icon: TrendingUp, roles: ['super_admin', 'admin'] },
            { label: 'Audit Logs', icon: FileSearch, roles: ['super_admin'] },
        ],
    },
    {
        label: 'SYSTEM',
        items: [
            { label: 'Account Settings', icon: Settings, 
                children: [{
                    label: 'Change Password',
                    path: ROUTES.changePassword,
                }]
            },
            { label: 'Integrations', icon: Plug, roles: ['super_admin'] },
            { label: 'System Logs', icon: Terminal, roles: ['super_admin'] },
        ],
    },
];

const canSee = (item, role) => !item.roles || item.roles.includes(role);

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const role = useAuthStore((state) => state.user?.role);
    const [openGroups, setOpenGroups] = useState({ 'Users & Roles': true });

    const toggleGroup = (label) => {
        setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    const isActive = (path) => path && location.pathname === path;

    return (
        <aside
            style={{
                width: '264px',
                minWidth: '264px',
                height: '100%',
                backgroundColor: '#062252',
                display: 'flex',
                flexDirection: 'column',
                fontFamily: "'DM Sans', sans-serif",
                borderRight: '1px solid rgba(255,255,255,0.06)',
            }}
        >

            <nav
                className="sidebar-scroll"
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '14px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                }}
            >
                <button
                    onClick={() => navigate(ROUTES.dashboard)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: '7px',
                        border: 'none',
                        cursor: 'pointer',
                        backgroundColor: isActive(ROUTES.dashboard) ? '#0363DC' : 'transparent',
                        color: isActive(ROUTES.dashboard) ? '#ffffff' : 'rgba(255,255,255,0.75)',
                        fontSize: '14px',
                        fontWeight: 600,
                        fontFamily: "'DM Sans', sans-serif",
                        textAlign: 'left',
                    }}
                >
                    <LayoutGrid size={17} strokeWidth={2} />
                    Dashboard
                </button>

                {NAV_GROUPS.map((group) => {
                    const visibleItems = group.items.filter((item) => canSee(item, role));
                    if (visibleItems.length === 0) return null;

                    return (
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
                                {visibleItems.map((item) => {
                                    const Icon = item.icon;
                                    const hasChildren = !!item.children;
                                    const visibleChildren = hasChildren
                                        ? item.children.filter((c) => canSee(c, role))
                                        : [];
                                    const isOpen = openGroups[item.label];
                                    const active = isActive(item.path);

                                    return (
                                        <div key={item.label}>
                                            <button
                                                onClick={() =>
                                                    hasChildren
                                                        ? toggleGroup(item.label)
                                                        : item.path && navigate(item.path)
                                                }
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    width: '100%',
                                                    padding: '9px 12px',
                                                    borderRadius: '7px',
                                                    border: 'none',
                                                    cursor: item.path || hasChildren ? 'pointer' : 'default',
                                                    backgroundColor: active ? '#0363DC' : 'transparent',
                                                    color: active ? '#ffffff' : 'rgba(255,255,255,0.75)',
                                                    fontSize: '14px',
                                                    fontWeight: 500,
                                                    fontFamily: "'DM Sans', sans-serif",
                                                    textAlign: 'left',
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
                                                    {visibleChildren.map((child) => {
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
                    );
                })}
            </nav>
        </aside>
    );
};

export default Sidebar;