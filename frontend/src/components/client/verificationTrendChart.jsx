import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div
            style={{
                backgroundColor: '#ffffff',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                padding: '8px 12px',
                boxShadow: '0 8px 24px rgba(6,34,82,0.12)',
                fontFamily: "'DM Sans', sans-serif",
            }}
        >
            <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#062252' }}>{label}</p>
            {payload.map((p) => (
                <p key={p.dataKey} style={{ margin: '2px 0 0', fontSize: '12px', color: p.color }}>
                    {p.name}: {p.value}
                </p>
            ))}
        </div>
    );
};

const VerificationTrendChart = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                    <linearGradient id="uploadsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0363DC" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#0363DC" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0EA5A0" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#0EA5A0" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F1F3" vertical={false} />
                <XAxis
                    dataKey="day"
                    tick={{ fontSize: 12, fill: '#9CA3AF', fontFamily: 'DM Sans' }}
                    axisLine={{ stroke: '#E8ECF3' }}
                    tickLine={false}
                />
                <YAxis
                    tick={{ fontSize: 12, fill: '#9CA3AF', fontFamily: 'DM Sans' }}
                    axisLine={false}
                    tickLine={false}
                    width={36}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                    type="monotone"
                    dataKey="uploads"
                    name="Uploads"
                    stroke="#0363DC"
                    strokeWidth={2}
                    fill="url(#uploadsGradient)"
                />
                <Area
                    type="monotone"
                    dataKey="completed"
                    name="Completed"
                    stroke="#0EA5A0"
                    strokeWidth={2}
                    fill="url(#completedGradient)"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
};

export default VerificationTrendChart;