import { motion } from 'framer-motion';
import {
    UploadCloud,
    Clock,
    RefreshCw,
    CheckCircle2,
    AlertTriangle,
    Download,
    Eye,
    MessageSquare,
    Plus,
    CheckCircle,
    XCircle,
    Info,
} from 'lucide-react';
import useClientAuthStore from '../../store/clientAuthStore';
import StatCard from '../../components/client/statCard';
import VerificationTrendChart from '../../components/client/verificationTrendChart';
import { mockStats, mockActivity, mockTrend, mockRecentUploads } from '../../data/mockClientDashboardData';

const STAT_ICONS = {
    total: UploadCloud,
    pending: Clock,
    inProgress: RefreshCw,
    completed: CheckCircle2,
    attention: AlertTriangle,
};

const ACTIVITY_ICONS = {
    completed: { icon: CheckCircle, color: '#16A34A' },
    warning: { icon: AlertTriangle, color: '#D97706' },
    info: { icon: Info, color: '#0363DC' },
    rejected: { icon: XCircle, color: '#DC2626' },
};

const STATUS_STYLES = {
    Completed: { bg: '#E1F5EE', color: '#085041' },
    Processing: { bg: '#E6F1FB', color: '#0C447C' },
    'Requires Attention': { bg: '#FDE8E8', color: '#991B1B' },
};

const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '14px',
    boxShadow: '0 1px 2px rgba(6,34,82,0.04), 0 8px 24px rgba(6,34,82,0.06)',
};

const QUICK_ACTIONS = [
    { label: 'Upload New Batch', icon: UploadCloud, primary: true },
    { label: 'Download Verification Report', icon: Download },
    { label: 'View Recent Results', icon: Eye },
    { label: 'Contact Support', icon: MessageSquare },
    { label: 'Request Additional Verification', icon: Plus },
];

const fadeUp = {
    hidden: { opacity: 0, y: 12 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    }),
};

const ClientDashboardHome = () => {
    const clientUser = useClientAuthStore((state) => state.clientUser);
    const firstName = clientUser?.full_name?.split(' ')[0] || 'there';
    const companyName = clientUser?.company_name || 'Your Organization';

    return (
        <div>
            {/* Header */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: '20px',
                }}
            >
                <div>
                    <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: '#062252' }}>
                        Welcome back, {firstName}
                    </h1>
                    <p style={{ margin: '4px 0 0', fontSize: '13.5px', color: '#6B7280' }}>
                        {companyName} <span style={{ color: '#D1D5DB' }}>&middot;</span>{' '}
                        <span style={{ color: '#16A34A', fontWeight: 600 }}>All systems operational</span>
                    </p>
                </div>

                <button
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: '#0363DC',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '9px',
                        padding: '10px 16px',
                        fontSize: '13.5px',
                        fontWeight: 600,
                        fontFamily: "'DM Sans', sans-serif",
                        cursor: 'pointer',
                    }}
                >
                    <Plus size={16} strokeWidth={2.5} />
                    New Upload
                </button>
            </motion.div>

            {/* Stat cards */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={1}
                style={{ display: 'flex', gap: '14px', marginBottom: '20px', flexWrap: 'wrap' }}
            >
                {mockStats.map((stat) => (
                    <StatCard
                        key={stat.key}
                        icon={STAT_ICONS[stat.key]}
                        label={stat.label}
                        value={stat.value}
                        trend={stat.trend}
                        trendPositive={stat.trendPositive}
                        color={stat.color}
                    />
                ))}
            </motion.div>

            {/* Activity + Quick actions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2} style={{ ...cardStyle, padding: '18px 20px' }}>
                    <p style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#062252' }}>Recent Activity</p>
                    <p style={{ margin: '2px 0 14px', fontSize: '12.5px', color: '#9CA3AF' }}>Today's verification events</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {mockActivity.map((event) => {
                            const cfg = ACTIVITY_ICONS[event.type] || ACTIVITY_ICONS.info;
                            const Icon = cfg.icon;
                            return (
                                <div key={event.id} style={{ display: 'flex', gap: '10px' }}>
                                    <div
                                        style={{
                                            width: '26px',
                                            height: '26px',
                                            borderRadius: '50%',
                                            backgroundColor: `${cfg.color}1A`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                            marginTop: '1px',
                                        }}
                                    >
                                        <Icon size={13} strokeWidth={2} color={cfg.color} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ margin: 0, fontSize: '13px', color: '#062252' }}>
                                            <span style={{ fontWeight: 600 }}>{event.title}</span>{' '}
                                            <span style={{ color: '#9CA3AF', fontWeight: 400 }}>{event.time}</span>
                                        </p>
                                        <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#6B7280' }}>{event.detail}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} style={{ ...cardStyle, padding: '18px 20px' }}>
                    <p style={{ margin: '0 0 14px', fontSize: '14px', fontWeight: 700, color: '#062252' }}>Quick Actions</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {QUICK_ACTIONS.map((action) => {
                            const Icon = action.icon;
                            return (
                                <button
                                    key={action.label}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        padding: '10px 14px',
                                        borderRadius: '8px',
                                        border: action.primary ? 'none' : '1px solid #E5E7EB',
                                        backgroundColor: action.primary ? '#0363DC' : '#ffffff',
                                        color: action.primary ? '#ffffff' : '#374151',
                                        fontSize: '13px',
                                        fontWeight: 600,
                                        fontFamily: "'DM Sans', sans-serif",
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                    }}
                                >
                                    <Icon size={15} strokeWidth={2} />
                                    {action.label}
                                </button>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            {/* Trend chart */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4} style={{ ...cardStyle, padding: '18px 20px', marginBottom: '20px' }}>
                <p style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#062252' }}>Verification Volume</p>
                <p style={{ margin: '2px 0 10px', fontSize: '12.5px', color: '#9CA3AF' }}>Last 7 days</p>
                <VerificationTrendChart data={mockTrend} />
            </motion.div>

            {/* Recent uploads */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5} style={{ ...cardStyle, padding: '18px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <div>
                        <p style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#062252' }}>Recent Uploads</p>
                        <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#9CA3AF' }}>Last 7 file submissions</p>
                    </div>
                    <span style={{ fontSize: '13px', color: '#0363DC', fontWeight: 600, cursor: 'pointer' }}>View all →</span>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                {['Upload ID', 'File Name', 'Upload Date', 'Records', 'Status', 'Progress'].map((h) => (
                                    <th
                                        key={h}
                                        style={{
                                            textAlign: 'left',
                                            fontSize: '11px',
                                            fontWeight: 700,
                                            color: '#9CA3AF',
                                            letterSpacing: '0.04em',
                                            padding: '0 12px 10px 0',
                                            borderBottom: '1px solid #F0F1F3',
                                        }}
                                    >
                                        {h.toUpperCase()}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {mockRecentUploads.map((row) => {
                                const statusStyle = STATUS_STYLES[row.status] || STATUS_STYLES.Processing;
                                return (
                                    <tr key={row.id}>
                                        <td style={{ padding: '12px 12px 12px 0', fontSize: '13px', color: '#062252', fontWeight: 600, borderBottom: '1px solid #F5F6F8' }}>
                                            {row.id}
                                        </td>
                                        <td style={{ padding: '12px 12px 12px 0', fontSize: '13px', color: '#374151', borderBottom: '1px solid #F5F6F8' }}>
                                            {row.fileName}
                                        </td>
                                        <td style={{ padding: '12px 12px 12px 0', fontSize: '13px', color: '#374151', borderBottom: '1px solid #F5F6F8' }}>
                                            {row.date}
                                        </td>
                                        <td style={{ padding: '12px 12px 12px 0', fontSize: '13px', color: '#374151', borderBottom: '1px solid #F5F6F8' }}>
                                            {row.records}
                                        </td>
                                        <td style={{ padding: '12px 12px 12px 0', borderBottom: '1px solid #F5F6F8' }}>
                                            <span
                                                style={{
                                                    backgroundColor: statusStyle.bg,
                                                    color: statusStyle.color,
                                                    fontSize: '11.5px',
                                                    fontWeight: 600,
                                                    padding: '4px 10px',
                                                    borderRadius: '20px',
                                                    whiteSpace: 'nowrap',
                                                }}
                                            >
                                                {row.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '12px 0', borderBottom: '1px solid #F5F6F8', minWidth: '100px' }}>
                                            <div style={{ background: '#F0F1F3', borderRadius: '4px', height: '6px', width: '90px' }}>
                                                <div
                                                    style={{
                                                        width: `${row.progress}%`,
                                                        backgroundColor: row.progress === 100 ? '#16A34A' : '#0363DC',
                                                        height: '6px',
                                                        borderRadius: '4px',
                                                    }}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
};

export default ClientDashboardHome;