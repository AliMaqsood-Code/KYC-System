const Skeleton = ({ width = '100%', height = '16px', radius = '6px', style = {} }) => (
    <div
        style={{
            width,
            height,
            borderRadius: radius,
            backgroundColor: '#E5E7EB',
            position: 'relative',
            overflow: 'hidden',
            ...style,
        }}
    >
        <div
            style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
                animation: 'skeleton-shimmer 1.4s ease-in-out infinite',
            }}
        />
    </div>
);

export default Skeleton;