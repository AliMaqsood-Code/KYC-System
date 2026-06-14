import { useEffect, useState } from 'react';
import { X, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';

const ToastAlert = ({ message, type = 'error', duration = 4000, onClose }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const showTimer = setTimeout(() => setVisible(true), 10);
        const hideTimer = setTimeout(() => {
            setVisible(false);
            setTimeout(onClose, 300);
        }, duration);

        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
        };
    }, [duration, onClose]);

    const styles = {
        error:   { bg: '#DC2626', icon: <AlertCircle size={16} /> },
        success: { bg: '#16A34A', icon: <CheckCircle size={16} /> },
        warning: { bg: '#D97706', icon: <AlertTriangle size={16} /> },
    };

    const current = styles[type];

    return (
        <div style={{
            position: 'fixed',
            top: '16px',
            right: '16px',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 16px',
            borderRadius: '8px',
            backgroundColor: current.bg,
            color: '#ffffff',
            fontSize: '14px',
            fontWeight: 500,
            minWidth: '280px',
            maxWidth: '360px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            fontFamily: "'DM Sans', sans-serif",
            transform: visible ? 'translateX(0)' : 'translateX(120%)',
            opacity: visible ? 1 : 0,
            transition: 'transform 0.3s ease, opacity 0.3s ease',
        }}>
            <span style={{ flexShrink: 0 }}>{current.icon}</span>
            <span style={{ flex: 1 }}>{message}</span>
            <button
                onClick={() => {
                    setVisible(false);
                    setTimeout(onClose, 300);
                }}
                style={{
                    background: 'none',
                    border: 'none',
                    color: '#ffffff',
                    cursor: 'pointer',
                    padding: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0,
                    opacity: 0.8,
                }}
            >
                <X size={14} />
            </button>
        </div>
    );
};

export default ToastAlert;