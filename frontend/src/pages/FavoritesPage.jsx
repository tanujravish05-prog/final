import { MOCK_PROPERTIES } from '../services/mockData'
import PropertyCard from '../components/PropertyCard'
import { useFavorites } from '../context/FavoritesContext'

export default function FavoritesPage() {
  const { favs } = useFavorites()
  
  const favoriteProperties = MOCK_PROPERTIES.filter(p => favs.includes(p.id))

  return (
    <div>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, marginBottom: 8 }}>
          Your Favorites ❤️
        </h1>
        <p style={{ color: 'var(--slate)', fontSize: 16 }}>
          {favoriteProperties.length} properties saved
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {favoriteProperties.map(prop => (
          <PropertyCard key={prop.id} property={prop} />
        ))}
      </div>

      {favoriteProperties.length === 0 && (
        <div style={{ textAlign: 'center', padding: 80, background: '#fff', borderRadius: 20, border: '1px dashed var(--border)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🏡</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>No favorites yet</h2>
          <p style={{ color: 'var(--slate)', fontSize: 15 }}>Click the heart icon on any property to save it here.</p>
        </div>
      )}
    </div>
  )
}
