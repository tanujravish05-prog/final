export default function Badge({ children, bg = 'var(--coral-light)', color = 'var(--coral)' }) {
  return (
    <span style={{ background: bg, color, fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20, letterSpacing: 0.3, display: 'inline-block' }}>
      {children}
    </span>
  )
}