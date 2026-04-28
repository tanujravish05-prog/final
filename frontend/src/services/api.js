import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 10000,
})

// Attach JWT from localStorage to every request
api.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('nf_user')
    if (raw) {
      const { token } = JSON.parse(raw)
      if (token) config.headers.Authorization = `Bearer ${token}`
    }
  } catch {}
  return config
})

// Global error handler
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('nf_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api