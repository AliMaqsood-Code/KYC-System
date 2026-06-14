import logo from '../../assets/logo.png';

const VaultXLogo = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img
            src={logo}
            alt="VaultX Global"
            style={{
                height: '60px',
            }}
        />
        <div>
            <p style={{
                color: '#ffffff',
                fontSize: '17px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                lineHeight: 1.1,
                margin: 0,
            }}>
                VAULTX
            </p>
            <p style={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: '11px',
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