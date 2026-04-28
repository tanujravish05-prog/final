import { useState } from 'react'
import toast from 'react-hot-toast'
import Modal from './ui/Modal'
import Input from './ui/Input'
import Btn from './ui/Btn'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export default function AddPropertyModal({ onClose, onSubmit }) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '',
    price: '',
    location: '',
    type: 'Apartment',
    beds: '',
    baths: '',
    sqft: '',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80' // default placeholder
  })

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async () => {
    if (!form.title || !form.price || !form.location) {
      toast.error('Title, Price, and Location are required!')
      return
    }

    setLoading(true)
    await sleep(600)
    
    const newProperty = {
      id: Date.now(),
      title: form.title,
      price: Number(form.price),
      location: form.location,
      type: form.type,
      beds: Number(form.beds) || 0,
      baths: Number(form.baths) || 0,
      sqft: Number(form.sqft) || 0,
      image: form.image,
      available: true,
      rating: 5.0,
      reviews: 0
    }

    onSubmit(newProperty)
    setLoading(false)
    toast.success('Property added successfully! 🎉')
    onClose()
  }

  return (
    <Modal open title="Add New Property" onClose={onClose}>
      <Input label="Property Title" value={form.title} onChange={update('title')} placeholder="e.g., Luxury Sea-facing Apartment" icon="🏡" />
      
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ flex: 1 }}><Input label="Price (₹/mo)" type="number" value={form.price} onChange={update('price')} placeholder="50000" icon="💰" /></div>
        <div style={{ flex: 1 }}><Input label="Location" value={form.location} onChange={update('location')} placeholder="Bandra, Mumbai" icon="📍" /></div>
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--slate)', marginBottom: 6 }}>Property Type</label>
            <select value={form.type} onChange={update('type')} style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: 10, fontSize: 14, outline: 'none', background: 'var(--bg)', fontFamily: 'inherit' }}>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Cottage">Cottage</option>
              <option value="Commercial">Commercial</option>
              <option value="Townhouse">Townhouse</option>
            </select>
          </div>
        </div>
        <div style={{ flex: 1 }}><Input label="Size (sqft)" type="number" value={form.sqft} onChange={update('sqft')} placeholder="1200" icon="📐" /></div>
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ flex: 1 }}><Input label="Bedrooms" type="number" value={form.beds} onChange={update('beds')} placeholder="3" icon="🛏" /></div>
        <div style={{ flex: 1 }}><Input label="Bathrooms" type="number" value={form.baths} onChange={update('baths')} placeholder="2" icon="🚿" /></div>
      </div>

      <Input label="Image URL" value={form.image} onChange={update('image')} placeholder="https://..." icon="🖼" />

      <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
        <Btn variant="secondary" onClick={onClose} style={{ flex: 1, justifyContent: 'center' }}>Cancel</Btn>
        <Btn variant="primary" onClick={submit} loading={loading} style={{ flex: 1, justifyContent: 'center' }}>Add Property</Btn>
      </div>
    </Modal>
  )
}
