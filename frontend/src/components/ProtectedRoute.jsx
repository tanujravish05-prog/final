import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * role: 'user' → any logged-in user (including admin)
 * role: 'admin' → admin only
 */
export default function ProtectedRoute({ role = 'user' }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />
  if (role === 'admin' && user.role !== 'admin') return <Navigate to="/" replace />

  return <Outlet />
}