export default function StatCard({ icon, label, value, bg = 'var(--coral-light)', color = 'var(--coral)' }) {
  return (
    <div style={{ background: '#fff', borderRadius: 16, padding: '20px 24px' }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 12 }}>
        {icon}
      </div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, color }}>{value}</div>
      <div style={{ color: 'var(--slate)', fontSize: 13, marginTop: 2 }}>{label}</div>
    </div>
  )
}