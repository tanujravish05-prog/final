import { useState } from 'react'
import { MOCK_PROPERTIES } from '../services/mockData'
import PropertyCard from '../components/PropertyCard'
import AddPropertyModal from '../components/AddPropertyModal'
import Btn from '../components/ui/Btn'
import toast from 'react-hot-toast'

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState(MOCK_PROPERTIES)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this property?')) {
      setProperties(prev => prev.filter(p => p.id !== id))
      toast.success('Property deleted successfully!')
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, marginBottom: 8, color: 'var(--navy)' }}>
            Manage Properties
          </h1>
          <p style={{ color: 'var(--slate)', fontSize: 16 }}>
            {properties.length} active listings
          </p>
        </div>
        <Btn variant="primary" onClick={() => setIsAddModalOpen(true)}>
          + Add New Property
        </Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {properties.map(prop => (
          <PropertyCard 
            key={prop.id} 
            property={prop} 
            showAdmin={true} 
            onDelete={handleDelete} 
          />
        ))}
      </div>

      {properties.length === 0 && (
        <div style={{ textAlign: 'center', padding: 80, background: '#fff', borderRadius: 20, border: '1px dashed var(--border)' }}>
          <p style={{ color: 'var(--slate)', fontSize: 16 }}>No properties found.</p>
        </div>
      )}

      {isAddModalOpen && (
        <AddPropertyModal 
          onClose={() => setIsAddModalOpen(false)} 
          onSubmit={(newProp) => {
            MOCK_PROPERTIES.unshift(newProp) // Mutate globally for the session
            setProperties([...MOCK_PROPERTIES]) // Update local state
          }} 
        />
      )}
    </div>
  )
}
