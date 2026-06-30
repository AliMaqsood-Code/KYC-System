import { AlertTriangle } from 'lucide-react';
import Button from '../ui/button';

const ConfirmDialog = ({
    open,
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    variant = 'danger',
    loading = false,
    onConfirm,
    onCancel,
}) => {
    if (!open) return null;

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(6, 34, 82, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
                fontFamily: "'DM Sans', sans-serif",
            }}
            onClick={onCancel}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '28px',
                    width: '380px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                }}
            >
                <div
                    style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: variant === 'danger' ? '#FEE2E2' : '#FEF3C7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '16px',
                    }}
                >
                    <AlertTriangle
                        size={22}
                        color={variant === 'danger' ? '#DC2626' : '#D97706'}
                        strokeWidth={2}
                    />
                </div>

                <h3 style={{ color: '#062252', fontSize: '17px', fontWeight: 700, margin: '0 0 8px 0' }}>
                    {title}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 24px 0', lineHeight: 1.5 }}>
                    {message}
                </p>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                    <Button variant="secondary" onClick={onCancel} disabled={loading}>
                        {cancelLabel}
                    </Button>
                    <Button variant={variant} onClick={onConfirm} loading={loading}>
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;