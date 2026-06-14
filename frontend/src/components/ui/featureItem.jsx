const FeatureItem = ({ icon, title, description }) => {
    return (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
            <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                backgroundColor: 'rgba(255,255,255,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
            }}>
                {icon}
            </div>
            <div>
                <p style={{
                    color: '#ffffff',
                    fontSize: '15px',
                    fontWeight: 600,
                    margin: '0 0 3px 0',
                }}>
                    {title}
                </p>
                <p style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontSize: '13.5px',
                    margin: 0,
                }}>
                    {description}
                </p>
            </div>
        </div>
    );
};

export default FeatureItem;