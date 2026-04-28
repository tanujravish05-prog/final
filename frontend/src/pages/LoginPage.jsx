import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import Input from '../components/ui/Input'
import Btn from '../components/ui/Btn'

export default function LoginPage() {
  const { login }   = useAuth()
  const navigate    = useNavigate()
  const [form, set] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const update = (k) => (e) => set((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (form.password.length < 6)  e.password = 'Min 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      // Store pending OTP verification flag
      sessionStorage.setItem('nf_pending_user', JSON.stringify(user))
      navigate('/otp')
    } catch (err) {
      toast.error(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg)' }}>
      {/* Form side */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800 }}>
              <span style={{ color: 'var(--coral)' }}>Nest</span>Find
            </h1>
            <p style={{ color: 'var(--slate)', fontSize: 14, marginTop: 6 }}>Sign in to your account</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); submit(); }} style={{ background: '#fff', borderRadius: 20, padding: 36, boxShadow: 'var(--shadow-md)' }}>
            <Input label="Email Address" type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" icon="✉️" error={errors.email} />
            <Input label="Password"      type="password" value={form.password} onChange={update('password')} placeholder="Min. 6 characters" icon="🔒" error={errors.password} />

            <Btn variant="primary" type="submit" loading={loading} style={{ width: '100%', justifyContent: 'center', marginBottom: 16 }}>
              Sign In
            </Btn>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
              <span style={{ fontSize: 12, color: 'var(--slate)' }}>or continue with</span>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>

            <button
              onClick={() => toast('Google login coming soon!', { icon: 'ℹ️' })}
              style={{ width: '100%', padding: 11, border: '1.5px solid var(--border)', borderRadius: 10, background: '#fff', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: 'var(--navy)', cursor: 'pointer' }}
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--slate)' }}>
              No account?{' '}
              <Link to="/register" style={{ color: 'var(--coral)', fontWeight: 600 }}>Register</Link>
            </p>
            <p style={{ textAlign: 'center', marginTop: 10, fontSize: 12, color: 'var(--slate)', background: 'var(--slate-light)', borderRadius: 8, padding: '8px 12px' }}>
              💡 Tip: include "admin" in your email to get admin access
            </p>
          </form>
        </div>
      </div>

      {/* Hero side */}
      <HeroPanel />
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.7 33.1 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 20-8 20-20 0-1.3-.1-2.7-.4-4z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16.1 18.9 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.4 35.6 26.8 36 24 36c-5.2 0-9.6-2.9-11.3-7.1l-6.5 5C9.7 39.7 16.3 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.8l6.2 5.2C40.9 35.8 44 30.3 44 24c0-1.3-.1-2.7-.4-4z"/>
    </svg>
  )
}

function HeroPanel() {
  return (
    <div style={{ flex: 1, background: `linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'var(--coral)', opacity: .08, top: -100, right: -100 }} />
      <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'var(--coral)', opacity: .06, bottom: -80, left: -60 }} />
      <div style={{ color: '#fff', maxWidth: 400, position: 'relative', zIndex: 1 }}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 42, fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>
          Find your dream rental home in India
        </h2>
        <p style={{ color: 'rgba(255,255,255,.65)', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
          Browse thousands of verified rental properties. Negotiate directly, move faster.
        </p>
        {[['🏠', '8,000+ verified listings'], ['🔑', 'Direct owner connect'], ['💬', 'In-app negotiation']].map(([icon, text]) => (
          <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{icon}</div>
            <span style={{ fontSize: 15, color: 'rgba(255,255,255,.85)' }}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}