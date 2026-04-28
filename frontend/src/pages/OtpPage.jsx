import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import Btn from '../components/ui/Btn'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export default function OtpPage() {
  const { user, setUser, verifyOtp } = useAuth()
  const navigate = useNavigate()
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [loading, setLoading] = useState(false)
  const refs = useRef([])

  const [pendingUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('nf_pending_user') || "{}");
    } catch {
      return {};
    }
  });

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return
    const next = [...otp]
    next[i] = val
    setOtp(next)
    if (val && i < 5) refs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) refs.current[i - 1]?.focus()
  }

  const verify = async () => {
    if (otp.join('').length < 6) { toast.error('Enter the complete 6-digit code'); return }
    setLoading(true)
    try {
      const email = pendingUser?.email || user?.email;
      if (!email) throw new Error("No email found for verification");

      const data = await verifyOtp(email, otp.join(''));

      const nf_user = { user: pendingUser?.email ? pendingUser : user, token: data.token };
      localStorage.setItem('nf_user', JSON.stringify(nf_user));
      setUser(nf_user.user);

      sessionStorage.removeItem('nf_pending_user')
      toast.success('Welcome to NestFind! 🏠')
      navigate(nf_user.user?.role === 'admin' ? '/admin' : '/')
    } catch (err) {
      toast.error(err.message || "OTP verification failed");
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <form onSubmit={(e) => { e.preventDefault(); verify(); }} style={{ background: '#fff', borderRadius: 20, padding: '40px 36px', boxShadow: 'var(--shadow-md)', textAlign: 'center' }} className="fade-up">
          <div style={{ fontSize: 52, marginBottom: 16 }}>📱</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Verify your account</h2>
          <p style={{ color: 'var(--slate)', fontSize: 14, marginBottom: 16, lineHeight: 1.6 }}>
            For your security, we've sent a secure 6-digit verification code to <strong>{pendingUser?.email || user?.email}</strong>. 
          </p>
          
          <details style={{ textAlign: 'left', marginBottom: 32, fontSize: 13, color: 'var(--slate)' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--coral)' }}>Need help finding the code?</summary>
            <div style={{ marginTop: 12, padding: 12, background: 'var(--bg)', borderRadius: 8, lineHeight: 1.6 }}>
              Please check your inbox and your spam/junk folder. The email should arrive within a few minutes. Enter the 6-digit code below to complete your sign-in securely.
            </div>
          </details>

          {/* OTP Inputs */}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 28 }}>
            {otp.map((v, i) => (
              <input
                key={i}
                ref={(el) => (refs.current[i] = el)}
                maxLength={1}
                value={v}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                style={{
                  width: 52, height: 58, textAlign: 'center', fontSize: 22, fontWeight: 700,
                  border: `2px solid ${v ? 'var(--coral)' : 'var(--border)'}`,
                  borderRadius: 12, outline: 'none', color: 'var(--navy)',
                  background: v ? 'var(--coral-light)' : '#fff',
                  transition: 'all .2s',
                }}
              />
            ))}
          </div>

          <Btn variant="primary" type="submit" loading={loading} style={{ width: '100%', justifyContent: 'center', marginBottom: 16 }}>
            Verify & Continue
          </Btn>

          <p style={{ fontSize: 13, color: 'var(--slate)' }}>
            Didn't receive it?{' '}
            <button style={{ color: 'var(--coral)', fontWeight: 600, fontSize: 13 }} onClick={() => toast.success('OTP resent!')}>
              Resend OTP
            </button>
          </p>
          <p style={{ fontSize: 12, color: 'var(--slate)', marginTop: 8 }}>
            (Demo: any 6 digits work)
          </p>
        </form>
      </div>
    </div>
  )
}