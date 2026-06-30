import useStatusTimer from '../../hooks/useStatusTimer';

const STATUS_CONFIG = {
    idle:    { label: 'Idle',    bg: '#DCFCE7', color: '#16A34A' },
    break:   { label: 'Break',   bg: '#FEF3C7', color: '#D97706' },
    lunch:   { label: 'Lunch',   bg: '#FEF3C7', color: '#D97706' },
    offline: { label: 'Offline', bg: '#F3F4F6', color: '#6B7280' },
};

const STATUS_LIMITS = { break: 15 * 60, lunch: 30 * 60 };

const AgentStatusBadge = ({ status, updatedAt }) => {
    const { display, elapsed } = useStatusTimer(updatedAt);
    const normalizedStatus = status || 'offline';
    const config = STATUS_CONFIG[normalizedStatus] || STATUS_CONFIG.offline;

    const isOverLimit = STATUS_LIMITS[normalizedStatus] && elapsed >= STATUS_LIMITS[normalizedStatus];

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px 10px',
                    borderRadius: '5px',
                    backgroundColor: config.bg,
                    color: config.color,
                    fontSize: '12.5px',
                    fontWeight: 600,
                    fontFamily: "'DM Sans', sans-serif",
                }}
            >
                {config.label}
            </span>
            {normalizedStatus !== 'offline' && (
                <span
                    style={{
                        fontSize: '12px',
                        fontWeight: isOverLimit ? 600 : 400,
                        color: isOverLimit ? '#DC2626' : '#9CA3AF',
                        fontFamily: "'DM Sans', sans-serif",
                    }}
                >
                    {display}
                </span>
            )}
        </div>
    );
};

export default AgentStatusBadge;