import { useNegotiations } from '../context/NegotiationContext'
import { MOCK_PROPERTIES } from '../services/mockData'
import Btn from '../components/ui/Btn'
import Badge from '../components/ui/Badge'
import toast from 'react-hot-toast'

export default function NegotiationsPage() {
  const { negotiations, updateStatus } = useNegotiations()

  const handleAction = (id, newStatus) => {
    updateStatus(id, newStatus)
    toast.success(`Offer ${newStatus}!`)
  }

  const getStatusColor = (status) => {
    if (status === 'accepted') return 'var(--coral)' // Not exactly green, but using coral
    if (status === 'rejected') return 'var(--danger)'
    return 'var(--slate)'
  }

  return (
    <div>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, marginBottom: 8, color: 'var(--navy)' }}>
          Active Negotiations
        </h1>
        <p style={{ color: 'var(--slate)', fontSize: 16 }}>
          Review and respond to offers from users.
        </p>
      </div>

      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--slate)' }}>Property</th>
              <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--slate)' }}>User</th>
              <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--slate)' }}>Offer</th>
              <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--slate)' }}>Status</th>
              <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--slate)', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {negotiations.map(neg => {
              const property = MOCK_PROPERTIES.find(p => p.id === neg.propertyId)
              return (
                <tr key={neg.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={property?.image} alt="" style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover' }} />
                      <div>
                        <p style={{ fontWeight: 600 }}>{property?.title || 'Unknown Property'}</p>
                        <p style={{ fontSize: 12, color: 'var(--slate)' }}>ID: #{neg.propertyId}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <p style={{ fontWeight: 600 }}>{neg.userName}</p>
                    <p style={{ fontSize: 12, color: 'var(--slate)' }}>{neg.date}</p>
                    {neg.message && (
                      <p style={{ fontSize: 13, color: 'var(--navy)', marginTop: 8, fontStyle: 'italic', background: 'rgba(0,0,0,0.03)', padding: 6, borderRadius: 6 }}>
                        "{neg.message}"
                      </p>
                    )}
                  </td>
                  <td style={{ padding: '16px 24px', fontWeight: 700, color: 'var(--navy)' }}>
                    ₹{neg.offerPrice.toLocaleString('en-IN')}/mo
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <Badge bg={getStatusColor(neg.status)} color="#fff">
                      {neg.status.toUpperCase()}
                    </Badge>
                  </td>
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    {neg.status === 'pending' ? (
                      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <Btn variant="primary" size="sm" onClick={() => handleAction(neg.id, 'accepted')}>Accept</Btn>
                        <Btn variant="danger" size="sm" onClick={() => handleAction(neg.id, 'rejected')}>Reject</Btn>
                      </div>
                    ) : (
                      <span style={{ fontSize: 13, color: 'var(--slate)' }}>Resolved</span>
                    )}
                  </td>
                </tr>
              )
            })}
            
            {negotiations.length === 0 && (
              <tr>
                <td colSpan="5" style={{ padding: '40px 24px', textAlign: 'center', color: 'var(--slate)' }}>
                  No active negotiations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
