import { useParams, Link } from 'react-router-dom'
import { MOCK_PROPERTIES } from '../services/mockData'
import Btn from '../components/ui/Btn'
import Badge from '../components/ui/Badge'
import Stars from '../components/ui/Stars'
import { useFavorites } from '../context/FavoritesContext'

export default function PropertyDetailsPage() {
  const { id } = useParams()
  const property = MOCK_PROPERTIES.find(p => p.id === Number(id))
  const { toggle, isFav } = useFavorites()
  
  if (!property) {
    return (
      <div style={{ padding: 60, textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, marginBottom: 16 }}>Property not found</h2>
        <Link to="/" style={{ color: 'var(--coral)', fontWeight: 600 }}>&larr; Go back home</Link>
      </div>
    )
  }

  const fav = isFav(property.id)

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }} className="fade-up">
      <Link to="/" style={{ color: 'var(--coral)', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>
        <span>&larr;</span> Back to Properties
      </Link>
      
      <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* Left Side: Image */}
        <div style={{ flex: '1 1 500px', borderRadius: 24, overflow: 'hidden', position: 'relative', boxShadow: 'var(--shadow-lg)' }}>
          <img src={property.image} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 450, display: 'block' }} />
          <div style={{ position: 'absolute', top: 20, left: 20 }}>
            <Badge>{property.type}</Badge>
          </div>
          {!property.available && (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Badge bg="var(--danger)" color="#fff" style={{ fontSize: 18, padding: '12px 24px' }}>Currently Unavailable</Badge>
            </div>
          )}
        </div>

        {/* Right Side: Details */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: 24, background: '#fff', padding: 32, borderRadius: 24, border: '1px solid var(--border)' }}>
          <div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 12 }}>
              {property.title}
            </h1>
            <p style={{ color: 'var(--slate)', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              📍 {property.location}
            </p>
          </div>

          <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--coral)' }}>
            ₹{property.price.toLocaleString('en-IN')}<span style={{ fontSize: 16, color: 'var(--slate)', fontWeight: 600 }}> / month</span>
          </div>

          <div style={{ display: 'flex', gap: 32, padding: '24px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--navy)' }}>{property.beds}</div>
              <div style={{ fontSize: 13, color: 'var(--slate)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>Bedrooms</div>
            </div>
            <div style={{ width: 1, background: 'var(--border)' }} />
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--navy)' }}>{property.baths}</div>
              <div style={{ fontSize: 13, color: 'var(--slate)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>Bathrooms</div>
            </div>
            <div style={{ width: 1, background: 'var(--border)' }} />
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--navy)' }}>{property.sqft.toLocaleString()}</div>
              <div style={{ fontSize: 13, color: 'var(--slate)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>Sq Ft</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Stars rating={property.rating} />
            <span style={{ fontWeight: 700, fontSize: 16 }}>{property.rating}</span>
            <span style={{ color: 'var(--slate)', fontSize: 14 }}>({property.reviews} verified reviews)</span>
          </div>

          <p style={{ lineHeight: 1.8, color: 'var(--slate)', fontSize: 15 }}>
            Experience luxurious living in this beautiful {property.type.toLowerCase()} located in the heart of {property.location}. 
            Featuring spacious rooms, natural light, premium fittings, and breathtaking views. Perfect for families or professionals looking for a modern lifestyle upgrade.
          </p>

          <div style={{ display: 'flex', gap: 16, marginTop: 'auto', paddingTop: 16 }}>
            <Btn variant="primary" size="lg" style={{ flex: 1, justifyContent: 'center' }}>
              Contact Agent
            </Btn>
            <Btn variant={fav ? 'primary' : 'secondary'} size="lg" onClick={() => toggle(property.id)} style={{ minWidth: 120, justifyContent: 'center' }}>
              {fav ? '♥ Saved' : '♡ Save'}
            </Btn>
          </div>
        </div>
      </div>
    </div>
  )
}
