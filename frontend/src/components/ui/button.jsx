import { useState } from 'react';

const Button = ({
    children,
    type = 'button',
    onClick,
    fullWidth = false,
    loading = false,
    disabled = false,
    variant = 'primary',
}) => {
    const [hovered, setHovered] = useState(false);

    const variants = {
        primary: {
            backgroundColor: hovered ? '#0251c0' : '#0363DC',
            color: '#ffffff',
            border: 'none',
        },
        secondary: {
            backgroundColor: 'transparent',
            color: '#0363DC',
            border: '1.5px solid #0363DC',
        },
        danger: {
            backgroundColor: hovered ? '#b91c1c' : '#DC2626',
            color: '#ffffff',
            border: 'none',
        },
        ghost: {
            backgroundColor: 'transparent',
            color: '#0363DC',
            border: 'none',
            textDecoration: hovered ? 'underline' : 'none',
        },
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                width: fullWidth ? '100%' : 'auto',
                height: '46px',
                borderRadius: '6px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: disabled || loading ? 'not-allowed' : 'pointer',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'background-color 0.15s ease',
                letterSpacing: '0.01em',
                opacity: disabled || loading ? 0.6 : 1,
                padding: '0 20px',
                ...variants[variant],
            }}
        >
            {loading ? 'Please wait...' : children}
        </button>
    );
};

export default Button;