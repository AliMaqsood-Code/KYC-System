import logo from '../../assets/logo2.png';

const VaultXLogo = ({ compact = false }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: compact ? '10px' : '12px' }}>
        <img
            src={logo}
            alt="VaultX Global"
            style={{
                height: compact ? '34px' : '60px',
            }}
        />
        <div>
            <p style={{
                color: '#ffffff',
                fontSize: compact ? '14px' : '17px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                lineHeight: 1.1,
                margin: 0,
            }}>
                VAULTX
            </p>
            <p style={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: compact ? '9.5px' : '11px',
                letterSpacing: '0.18em',
                fontWeight: 500,
                margin: 0,
            }}>
                GLOBAL
            </p>
        </div>
    </div>
);

export default VaultXLogo;