import Spinner from './Spinner'

const SIZES = {
  sm: { padding: '8px 16px',  fontSize: 13 },
  md: { padding: '11px 24px', fontSize: 14 },
  lg: { padding: '14px 32px', fontSize: 15 },
}

const VARIANTS = {
  primary:   { background: 'var(--coral)',   color: '#fff',           border: 'none' },
  secondary: { background: 'transparent',    color: 'var(--navy)',    border: '1.5px solid var(--border)' },
  ghost:     { background: 'transparent',    color: 'var(--coral)',   border: '1.5px solid var(--coral)' },
  danger:    { background: 'var(--danger)',  color: '#fff',           border: 'none' },
  success:   { background: 'var(--success)', color: '#fff',           border: 'none' },
  warning:   { background: 'var(--warning)', color: '#fff',           border: 'none' },
}

export default function Btn({ children, variant = 'primary', size = 'md', onClick, loading, style: sx, disabled, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        ...SIZES[size],
        ...VARIANTS[variant],
        borderRadius: 10,
        fontWeight: 600,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        transition: 'all .2s',
        opacity: disabled ? 0.5 : 1,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        ...sx,
      }}
    >
      {loading ? <Spinner size={16} /> : children}
    </button>
  )
}