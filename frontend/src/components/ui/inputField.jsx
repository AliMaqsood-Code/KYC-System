import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InputField = ({
    label,
    type = 'text',
    placeholder = '',
    value,
    onChange,
}) => {
    const [focused, setFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {label && (
                <label style={{
                    color: '#373E48',
                    fontSize: '14px',
                    fontWeight: 500,
                }}>
                    {label}
                </label>
            )}
            <div style={{ position: 'relative' }}>
                <input
                    type={inputType}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    style={{
                        width: '100%',
                        height: '46px',
                        backgroundColor: '#F4F5F7',
                        border: `1.5px solid ${focused ? '#0363DC' : '#D1D5DB'}`,
                        borderRadius: '6px',
                        padding: isPassword ? '0 48px 0 14px' : '0 14px',
                        fontSize: '15px',
                        color: '#062252',
                        outline: 'none',
                        boxSizing: 'border-box',
                        transition: 'border-color 0.15s ease',
                        fontFamily: "'DM Sans', sans-serif",
                    }}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                            position: 'absolute',
                            right: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            padding: '4px',
                            cursor: 'pointer',
                            color: '#9CA3AF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {showPassword
                            ? <EyeOff size={18} strokeWidth={1.75} />
                            : <Eye size={18} strokeWidth={1.75} />
                        }
                    </button>
                )}
            </div>
        </div>
    );
};

export default InputField;