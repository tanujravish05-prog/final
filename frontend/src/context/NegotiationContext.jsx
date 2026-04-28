import { createContext, useContext, useState } from 'react'
import { MOCK_NEGOTIATIONS } from '../services/mockData'

const NegotiationContext = createContext(null)

export function NegotiationProvider({ children }) {
  const [negotiations, setNegotiations] = useState(MOCK_NEGOTIATIONS)

  const addNegotiation = (entry) =>
    setNegotiations((n) => [{ id: Date.now(), ...entry, status: 'pending', date: new Date().toISOString().slice(0, 10) }, ...n])

  const updateStatus = (id, status) =>
    setNegotiations((n) => n.map((x) => (x.id === id ? { ...x, status } : x)))

  return (
    <NegotiationContext.Provider value={{ negotiations, addNegotiation, updateStatus }}>
      {children}
    </NegotiationContext.Provider>
  )
}

export const useNegotiations = () => useContext(NegotiationContext)