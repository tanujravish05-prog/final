import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useFavorites } from '../context/FavoritesContext'
import Badge from './ui/Badge'
import Btn from './ui/Btn'
import Stars from './ui/Stars'

const fmtPrice = (p) => `₹${p.toLocaleString('en-IN')}/mo`

export default function PropertyCard({ property, showAdmin = false, onDelete, onNegotiate }) {
  const { toggle, isFav } = useFavorites()
  const navigate          = useNavigate()
  const fav               = isFav(property.id)
  const [hover, setHover] = useState(false)

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: '#fff', borderRadius: 18, overflow: 'hidden',
        border: '1px solid var(--border)', transition: 'transform .2s, box-shadow .2s',
        transform: hover ? 'translateY(-4px)' : 'none',
        boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
        <img src={property.image} alt={property.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .4s', transform: hover ? 'scale(1.05)' : 'none' }} />
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <Badge>{property.type}</Badge>
        </div>
        {!property.available && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Badge bg="var(--danger)" color="#fff">Not Available</Badge>
          </div>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); toggle(property.id); toast[fav ? 'error' : 'success'](fav ? 'Removed from favorites' : 'Saved to favorites ❤️') }}
          style={{ position: 'absolute', top: 12, right: 12, background: fav ? 'var(--coral)' : 'rgba(255,255,255,.9)', border: 'none', borderRadius: '50%', width: 36, height: 36, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center', color: fav ? '#fff' : 'var(--coral)', transition: 'all .2s' }}>
          {fav ? '♥' : '♡'}
        </button>
      </div>

      {/* Body */}
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.3, flex: 1, paddingRight: 8 }}>{property.title}</h3>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800, color: 'var(--coral)', whiteSpace: 'nowrap' }}>{fmtPrice(property.price)}</span>
        </div>

        <p style={{ color: 'var(--slate)', fontSize: 13, marginBottom: 10 }}>📍 {property.location}</p>

        <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--slate)', marginBottom: 12 }}>
          {property.beds > 0 && <span>🛏 {property.beds} bed{property.beds > 1 ? 's' : ''}</span>}
          <span>🚿 {property.baths} bath{property.baths > 1 ? 's' : ''}</span>
          <span>📐 {property.sqft.toLocaleString()} sqft</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <Stars rating={property.rating} />
          <span style={{ fontSize: 12, color: 'var(--slate)' }}>{property.reviews} reviews</span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <Btn variant="primary" size="sm" onClick={() => navigate(`/property/${property.id}`)} style={{ flex: 1, justifyContent: 'center' }}>
            View Details
          </Btn>
          {!showAdmin && property.available && (
            <Btn variant="ghost" size="sm" onClick={() => onNegotiate && onNegotiate(property)}>Offer</Btn>
          )}
          {showAdmin && (
            <Btn variant="danger" size="sm" onClick={() => onDelete && onDelete(property.id)}>Delete</Btn>
          )}
        </div>
      </div>
    </div>
  )
}