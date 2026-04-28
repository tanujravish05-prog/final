import Btn from './ui/Btn'

const SELECT_OPTIONS = {
  type:  ['All Types', 'Villa', 'Apartment', 'Penthouse', 'Cottage', 'Commercial'],
  price: ['Any Price', 'Under ₹20k', '₹20k–₹50k', '₹50k–₹1L', 'Above ₹1L'],
  avail: ['All', 'Available', 'Not Available'],
}

export default function SearchBar({ search, setSearch, filter, setFilter }) {
  return (
    <div style={{ background: '#fff', borderRadius: 16, padding: '16px 20px', boxShadow: 'var(--shadow-md)', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 15 }}>🔍</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by city, title, type…"
          style={{ width: '100%', padding: '10px 14px 10px 40px', border: '1.5px solid var(--border)', borderRadius: 10, fontSize: 14, outline: 'none', transition: 'border .2s' }}
          onFocus={(e) => (e.target.style.borderColor = 'var(--coral)')}
          onBlur={(e)  => (e.target.style.borderColor = 'var(--border)')}
        />
      </div>

      {Object.entries(SELECT_OPTIONS).map(([key, opts]) => (
        <select
          key={key}
          value={filter[key] || opts[0]}
          onChange={(e) => setFilter((f) => ({ ...f, [key]: e.target.value }))}
          style={{ padding: '10px 14px', border: '1.5px solid var(--border)', borderRadius: 10, fontSize: 13, background: '#fff', outline: 'none', cursor: 'pointer' }}
        >
          {opts.map((o) => <option key={o}>{o}</option>)}
        </select>
      ))}

      <Btn variant="secondary" size="sm" onClick={() => { setSearch(''); setFilter({}) }}>Clear</Btn>
    </div>
  )
}