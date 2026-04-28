import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import Input from '../components/ui/Input'
import Btn from '../components/ui/Btn'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate     = useNavigate()
  const [form, set]  = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const update = (k) => (e) => set((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())             e.name     = 'Name is required'
    if (!form.email.includes('@'))     e.email    = 'Valid email required'
    if (form.password.length < 6)      e.password = 'Min 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      const user = await register(form.name, form.email, form.password)
      sessionStorage.setItem('nf_pending_user', JSON.stringify(user))
      navigate('/otp')
    } catch (err) {
      toast.error(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800 }}>
            <span style={{ color: 'var(--coral)' }}>Nest</span>Find
          </h1>
          <p style={{ color: 'var(--slate)', fontSize: 14, marginTop: 6 }}>Create your account</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); submit(); }} style={{ background: '#fff', borderRadius: 20, padding: 36, boxShadow: 'var(--shadow-md)' }}>
          <Input label="Full Name"    value={form.name}    onChange={update('name')}    placeholder="Rahul Sharma"       icon="👤" error={errors.name} />
          <Input label="Email"        type="email" value={form.email}   onChange={update('email')}   placeholder="you@example.com"    icon="✉️" error={errors.email} />
          <Input label="Password"     type="password" value={form.password} onChange={update('password')} placeholder="Min 6 characters" icon="🔒" error={errors.password} />
          <Input label="Confirm Password" type="password" value={form.confirm}  onChange={update('confirm')}  placeholder="Re-enter password" icon="🔒" error={errors.confirm} />

          <Btn variant="primary" type="submit" loading={loading} style={{ width: '100%', justifyContent: 'center' }}>
            Create Account
          </Btn>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--slate)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--coral)', fontWeight: 600 }}>Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  )
}