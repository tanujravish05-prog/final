import { useState } from 'react'
import { MOCK_PROPERTIES } from '../services/mockData'
import PropertyCard from '../components/PropertyCard'
import SearchBar from '../components/SearchBar'
import NegotiationModal from '../components/NegotiationModal'
import { useNegotiations } from '../context/NegotiationContext'
import toast from 'react-hot-toast'

export default function HomePage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState({})
  const [negotiatingProperty, setNegotiatingProperty] = useState(null)
  const { addNegotiation } = useNegotiations()

  const filtered = MOCK_PROPERTIES.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.location.toLowerCase().includes(search.toLowerCase()) ||
                          p.type.toLowerCase().includes(search.toLowerCase());
                          
    const matchesType = !filter.type || filter.type === 'All Types' || p.type === filter.type;
    
    let matchesAvail = true;
    if (filter.avail === 'Available') matchesAvail = p.available === true;
    if (filter.avail === 'Not Available') matchesAvail = p.available === false;

    return matchesSearch && matchesType && matchesAvail;
  })

  const handleOfferSubmit = (offerPrice) => {
    addNegotiation({
      propertyId: negotiatingProperty.id,
      userName: 'Current User', // In a real app we'd pull from AuthContext
      offerPrice: Number(offerPrice)
    })
    toast.success('Offer submitted to the owner!')
    setNegotiatingProperty(null)
  }

  return (
    <div>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, marginBottom: 16 }}>
          Discover your next home
        </h1>
        <SearchBar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {filtered.map(prop => (
          <PropertyCard 
            key={prop.id} 
            property={prop} 
            onNegotiate={(p) => setNegotiatingProperty(p)} 
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--slate)' }}>
          No properties match your search.
        </div>
      )}

      {negotiatingProperty && (
        <NegotiationModal
          property={negotiatingProperty}
          onClose={() => setNegotiatingProperty(null)}
          onSubmit={handleOfferSubmit}
        />
      )}
    </div>
  )
}
