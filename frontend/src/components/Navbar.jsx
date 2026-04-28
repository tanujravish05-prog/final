import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useFavorites } from '../context/FavoritesContext'

const s = {
  nav:    { background: '#fff', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100, padding: '0 32px' },
  inner:  { maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 },
  logo:   { fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, cursor: 'pointer' },
  links:  { display: 'flex', gap: 4, alignItems: 'center' },
  avatar: { width: 38, height: 38, borderRadius: '50%', border: '2px solid var(--coral)', cursor: 'pointer', objectFit: 'cover' },
  menu:   { position: 'absolute', right: 0, top: 50, background: '#fff', borderRadius: 14, border: '1px solid var(--border)', padding: 8, minWidth: 180, boxShadow: '0 8px 30px rgba(0,0,0,.12)', zIndex: 200 },
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const { favs }         = useFavorites()
  const navigate         = useNavigate()
  const [open, setOpen]  = useState(false)

  const isAdmin = user?.role === 'admin'

  const userLinks  = [['/', 'Browse'], ['/favorites', 'Favorites'], ['/chat', 'Messages']]
  const adminLinks = [['/admin', 'Dashboard'], ['/admin/properties', 'Properties'], ['/admin/negotiations', 'Negotiations'], ['/admin/chat', 'Chat']]
  const links      = isAdmin ? adminLinks : userLinks

  const navLinkStyle = ({ isActive }) => ({
    padding: '8px 14px', borderRadius: 10,
    background: isActive ? 'var(--coral-light)' : 'transparent',
    color: isActive ? 'var(--coral)' : 'var(--slate)',
    fontWeight: isActive ? 600 : 400, fontSize: 14, display: 'inline-block',
    transition: 'all .2s', position: 'relative',
  })

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        {/* Logo */}
        <div style={s.logo} onClick={() => navigate(isAdmin ? '/admin' : '/')}>
          <span style={{ color: 'var(--coral)' }}>Nest</span>Find
        </div>

        {/* Nav links */}
        <div style={s.links}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/' || to === '/admin'} style={navLinkStyle}>
              {label}
              {to === '/favorites' && favs.length > 0 && (
                <span style={{ position: 'absolute', top: 4, right: 4, background: 'var(--coral)', color: '#fff', borderRadius: '50%', width: 16, height: 16, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                  {favs.length}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Avatar + dropdown */}
        <div style={{ position: 'relative' }}>
          <img src={user?.avatar} alt="" style={s.avatar} onClick={() => setOpen(!open)} />
          {open && (
            <div style={s.menu}>
              <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', marginBottom: 4 }}>
                <p style={{ fontWeight: 600, fontSize: 14 }}>{user?.name}</p>
                <p style={{ fontSize: 12, color: 'var(--slate)' }}>{user?.email}</p>
              </div>
              <button onClick={() => { navigate(isAdmin ? '/admin/profile' : '/profile'); setOpen(false) }}
                style={{ width: '100%', textAlign: 'left', padding: '8px 14px', fontSize: 14, borderRadius: 8, color: 'var(--navy)' }}>
                👤 Profile
              </button>
              <button onClick={() => { logout(); toast.success('Signed out!'); navigate('/login') }}
                style={{ width: '100%', textAlign: 'left', padding: '8px 14px', fontSize: 14, borderRadius: 8, color: 'var(--danger)' }}>
                🚪 Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}