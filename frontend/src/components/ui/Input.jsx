export default function Input({ label, type = 'text', value, onChange, placeholder, icon, error, style: sx }) {
  return (
    <div style={{ marginBottom: 16, ...sx }}>
      {label && (
        <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--slate)', marginBottom: 6 }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {icon && (
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', fontSize: 15, color: 'var(--slate)' }}>
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: icon ? '11px 14px 11px 42px' : '11px 14px',
            border: `1.5px solid ${error ? 'var(--danger)' : 'var(--border)'}`,
            borderRadius: 10,
            fontSize: 14,
            background: '#fff',
            color: 'var(--navy)',
            outline: 'none',
            transition: 'border .2s',
          }}
          onFocus={(e) => (e.target.style.borderColor = error ? 'var(--danger)' : 'var(--coral)')}
          onBlur={(e)  => (e.target.style.borderColor = error ? 'var(--danger)' : 'var(--border)')}
        />
      </div>
      {error && <p style={{ color: 'var(--danger)', fontSize: 12, marginTop: 4 }}>{error}</p>}
    </div>
  )
}