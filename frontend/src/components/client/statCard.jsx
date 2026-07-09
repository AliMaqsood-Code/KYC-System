import { ArrowUpRight } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, trend, trendPositive, color }) => {
    return (
        <div
            style={{
                flex: 1,
                minWidth: 0,
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '16px 18px',
                boxShadow: '0 1px 2px rgba(6,34,82,0.04), 0 8px 24px rgba(6,34,82,0.06)',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div
                    style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '9px',
                        backgroundColor: `${color}1A`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {Icon && <Icon size={17} strokeWidth={2} color={color} />}
                </div>
                {trend && (
                    <span
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '2px',
                            fontSize: '12px',
                            fontWeight: 700,
                            color: trendPositive ? '#16A34A' : '#DC2626',
                        }}
                    >
                        <ArrowUpRight size={13} strokeWidth={2.5} />
                        {trend}
                    </span>
                )}
            </div>

            <p
                className="font-display"
                style={{ margin: 0, fontSize: '26px', fontWeight: 700, color: '#062252', lineHeight: 1.1 }}
            >
                {value.toLocaleString()}
            </p>
            <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#6B7280', fontWeight: 500 }}>
                {label}
            </p>
        </div>
    );
};

export default StatCard;