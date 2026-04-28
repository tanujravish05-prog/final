import api from './api'
import { MOCK_PROPERTIES } from './mockData'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ─── Swap these with real api calls once you have a backend ──────────────────

export const getProperties = async (params = {}) => {
  // Real:  return api.get('/properties', { params }).then(r => r.data)
  await sleep(400)
  return MOCK_PROPERTIES
}

export const getProperty = async (id) => {
  // Real:  return api.get(`/properties/${id}`).then(r => r.data)
  await sleep(300)
  return MOCK_PROPERTIES.find((p) => p.id === Number(id)) || null
}

export const createProperty = async (data) => {
  // Real:  return api.post('/properties', data).then(r => r.data)
  await sleep(800)
  return { id: Date.now(), ...data, rating: 4.5, reviews: 0, available: true }
}

export const deleteProperty = async (id) => {
  // Real:  return api.delete(`/properties/${id}`)
  await sleep(500)
  return { success: true }
}