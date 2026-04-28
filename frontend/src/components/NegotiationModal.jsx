import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useNegotiations } from '../context/NegotiationContext'
import { useChat } from '../context/ChatContext'
import Modal from './ui/Modal'
import Input from './ui/Input'
import Btn from './ui/Btn'

const fmtPrice = (p) => `₹${p.toLocaleString('en-IN')}`
const sleep    = (ms) => new Promise((r) => setTimeout(r, ms))

export default function NegotiationModal({ property, onClose }) {
  const { user }           = useAuth()
  const { addNegotiation } = useNegotiations()
  const { addMessage = () => {} }  = useChat() || {}
  const [offer, setOffer]  = useState('')
  const [msg,   setMsg]    = useState('')
  const [loading, setLoading] = useState(false)

  if (!property) return null

  const diff = offer && !isNaN(offer) ? Number(offer) - property.price : null
  const pct  = diff !== null ? Math.round(Math.abs(diff) / property.price * 100) : 0

  const submit = async () => {
    if (!offer || isNaN(offer) || Number(offer) <= 0) { toast.error('Enter a valid offer amount'); return }
    setLoading(true)
    await sleep(900)
    addNegotiation({ propertyId: property.id, userId: user?.id, userName: user?.name || 'Customer', offerPrice: Number(offer), message: msg })
    
    // Dispatch Direct Message to Admin
    addMessage(`[System]: User ${user?.name || 'Customer'} has made an offer of ₹${Number(offer).toLocaleString('en-IN')}/mo on "${property.title}".`, 'system')
    if (msg.trim()) {
      addMessage(`"${msg}"`, 'user')
    }

    setLoading(false)
    toast.success(`Offer of ${fmtPrice(Number(offer))} sent! 🎉`)
    onClose()
  }

  return (
    <Modal open title="Make an Offer" onClose={onClose}>
      {/* Property preview */}
      <div style={{ background: 'var(--coral-light)', borderRadius: 12, padding: 14, marginBottom: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
        <img src={property.image} alt="" style={{ width: 68, height: 68, borderRadius: 10, objectFit: 'cover' }} />
        <div>
          <p style={{ fontWeight: 600, fontSize: 15 }}>{property.title}</p>
          <p style={{ color: 'var(--slate)', fontSize: 13 }}>{property.location}</p>
          <p style={{ color: 'var(--coral)', fontWeight: 700, marginTop: 4 }}>Listed at {fmtPrice(property.price)}/mo</p>
        </div>
      </div>

      <Input label="Your Offer Price (₹/month)" type="number" value={offer} onChange={(e) => setOffer(e.target.value)}
        placeholder={String(Math.round(property.price * 0.9))} icon="💰" />

      {diff !== null && Number(offer) > 0 && (
        <div style={{ background: diff < 0 ? '#E6F9F0' : '#FEE2E2', borderRadius: 10, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: diff < 0 ? 'var(--success)' : 'var(--danger)' }}>
          {diff < 0 ? `💡 ${pct}% below asking price` : `⚠️ ${pct}% above asking — consider lowering`}
        </div>
      )}

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--slate)', marginBottom: 6 }}>Message to owner (optional)</label>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="I'm very interested because..."
          style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: 10, fontSize: 14, resize: 'none', height: 88, outline: 'none', fontFamily: 'inherit' }} />
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <Btn variant="secondary" onClick={onClose} style={{ flex: 1, justifyContent: 'center' }}>Cancel</Btn>
        <Btn variant="primary" onClick={submit} loading={loading} style={{ flex: 1, justifyContent: 'center' }}>Send Offer</Btn>
      </div>
    </Modal>
  )
}