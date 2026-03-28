import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useIsMobile } from '../hooks/useIsMobile.js'

const CATEGORY_TILES = [
  { emoji: '🔧', bg: '#E2F5EC', label: 'Plumbing'   },
  { emoji: '⚡', bg: '#E6F0FB', label: 'Electrical' },
  { emoji: '❄️', bg: '#E6F0FB', label: 'HVAC'       },
  { emoji: '🔥', bg: '#FFF0E8', label: 'Gas'        },
  { emoji: '🔨', bg: '#FFF0E8', label: 'Tools'      },
  { emoji: '🦺', bg: '#E2F5EC', label: 'Safety'     },
]

export default function Login() {
  const [mode, setMode]           = useState('signin')
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')
  const [showPass, setShowPass]   = useState(false)

  // Shared fields
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')

  // Sign-up only
  const [name, setName]           = useState('')
  const [phone, setPhone]         = useState('')
  const [accountType, setAccountType] = useState('Tradesperson')

  const { login, signup }   = useAuth()
  const navigate            = useNavigate()
  const isMobile            = useIsMobile()

  function switchMode(m) {
    setMode(m)
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (mode === 'signin') {
      if (!email.trim() || !password) { setError('Please enter your email and password.'); return }
    } else {
      if (!name.trim() || !email.trim() || !password) {
        setError('Please fill in all required fields.')
        return
      }
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 700)) // simulate network

    if (mode === 'signin') {
      login(email, password)
    } else {
      signup({ name: name.trim(), email: email.trim(), phone, type: accountType })
    }

    setLoading(false)
    navigate('/browse')
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'var(--fog)',
    }}>
      {/* ── Left brand panel (desktop only) ── */}
      {!isMobile && (
        <div style={{
          width: 420,
          flexShrink: 0,
          background: 'var(--ink)',
          display: 'flex',
          flexDirection: 'column',
          padding: '48px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Background decoration */}
          <div style={{
            position: 'absolute',
            bottom: -80,
            right: -80,
            width: 320,
            height: 320,
            borderRadius: '50%',
            background: 'rgba(232, 80, 10, 0.07)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute',
            top: -60,
            left: -60,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(26, 158, 106, 0.06)',
            pointerEvents: 'none',
          }} />

          {/* Logo */}
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 40,
            letterSpacing: 2,
            color: '#fff',
            marginBottom: 12,
          }}>
            QUICK<span style={{ color: 'var(--fire)' }}>FIT</span>
          </div>

          {/* Tagline */}
          <div style={{
            fontSize: 16,
            color: '#7a9490',
            fontWeight: 500,
            lineHeight: 1.5,
            marginBottom: 48,
            maxWidth: 280,
          }}>
            Parts delivered to your door in minutes — not hours.
          </div>

          {/* Category tiles */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 12,
            marginBottom: 48,
          }}>
            {CATEGORY_TILES.map(({ emoji, bg, label }) => (
              <div key={label} style={{
                background: '#182018',
                borderRadius: 12,
                padding: '14px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                border: '1px solid #2a3530',
              }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                }}>
                  {emoji}
                </div>
                <span style={{ fontSize: 11, color: '#7a9490', fontWeight: 500 }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Social proof */}
          <div style={{ marginTop: 'auto' }}>
            <div style={{ fontSize: 13, color: '#4a6460', marginBottom: 16 }}>
              Trusted by tradespeople across the GTA
            </div>
            <div style={{ display: 'flex', gap: 20 }}>
              {[['500+', 'Contractors'], ['18', 'Categories'], ['22 min', 'Avg delivery']].map(([val, lbl]) => (
                <div key={lbl}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 22,
                    letterSpacing: 1,
                    color: 'var(--fire)',
                  }}>
                    {val}
                  </div>
                  <div style={{ fontSize: 11, color: '#4a6460' }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Right form panel ── */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isMobile ? '32px 20px' : '48px 40px',
      }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          {/* Mobile logo */}
          {isMobile && (
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 32,
              letterSpacing: 2,
              color: 'var(--ink)',
              marginBottom: 28,
              textAlign: 'center',
            }}>
              QUICK<span style={{ color: 'var(--fire)' }}>FIT</span>
            </div>
          )}

          {/* Mode toggle */}
          <div style={{
            display: 'flex',
            background: '#fff',
            border: '1px solid var(--smoke)',
            borderRadius: 999,
            padding: 4,
            marginBottom: 28,
          }}>
            {[
              { key: 'signin',  label: 'Sign In' },
              { key: 'signup',  label: 'Create Account' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => switchMode(key)}
                style={{
                  flex: 1,
                  padding: '9px',
                  borderRadius: 999,
                  border: 'none',
                  background: mode === key ? 'var(--ink)' : 'transparent',
                  color: mode === key ? '#fff' : 'var(--slate)',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'background 0.2s ease, color 0.2s ease',
                  fontFamily: "'Instrument Sans', sans-serif",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Heading */}
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 30,
            letterSpacing: 1,
            color: 'var(--ink)',
            marginBottom: 6,
          }}>
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--mist)', marginBottom: 28 }}>
            {mode === 'signin'
              ? 'Sign in to track orders and save your details.'
              : 'Join QuickFit and get parts delivered in minutes.'}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {mode === 'signup' && (
              <div>
                <label style={labelStyle}>Full Name *</label>
                <input
                  className="form-input"
                  placeholder="Mike Chen"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  style={inputStyle}
                />
              </div>
            )}

            <div>
              <label style={labelStyle}>Email Address *</label>
              <input
                className="form-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={inputStyle}
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label style={labelStyle}>Phone Number</label>
                <input
                  className="form-input"
                  type="tel"
                  placeholder="(416) 555-0100"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  style={inputStyle}
                />
              </div>
            )}

            <div>
              <label style={labelStyle}>Password *</label>
              <div style={{ position: 'relative' }}>
                <input
                  className="form-input"
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ ...inputStyle, paddingRight: 44 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(s => !s)}
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 16,
                    color: 'var(--mist)',
                    padding: 0,
                    lineHeight: 1,
                  }}
                >
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label style={labelStyle}>Account Type</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {['Tradesperson', 'Homeowner'].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setAccountType(type)}
                      style={{
                        flex: 1,
                        padding: '11px',
                        borderRadius: 10,
                        border: `1.5px solid ${accountType === type ? 'var(--fire)' : 'var(--smoke)'}`,
                        background: accountType === type ? 'var(--fire-pale)' : '#fff',
                        color: accountType === type ? 'var(--fire)' : 'var(--slate)',
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                        fontFamily: "'Instrument Sans', sans-serif",
                      }}
                    >
                      {type === 'Tradesperson' ? '🔧 ' : '🏠 '}{type}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div style={{
                background: '#FFF0F0',
                border: '1px solid #FFD0D0',
                borderRadius: 8,
                padding: '10px 14px',
                fontSize: 13,
                color: '#C0392B',
              }}>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                marginTop: 4,
                background: loading ? 'var(--smoke)' : 'var(--fire)',
                color: loading ? 'var(--mist)' : '#fff',
                border: 'none',
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.15s ease',
                fontFamily: "'Instrument Sans', sans-serif",
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = 'var(--fire-dark)' }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = 'var(--fire)' }}
            >
              {loading ? (
                <>
                  <span style={{
                    width: 16, height: 16, borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#fff',
                    animation: 'spin 0.7s linear infinite',
                    display: 'inline-block',
                  }} />
                  {mode === 'signin' ? 'Signing in…' : 'Creating account…'}
                </>
              ) : (
                mode === 'signin' ? 'Sign In →' : 'Create Account →'
              )}
            </button>

            {/* Continue as guest */}
            <div style={{ textAlign: 'center', marginTop: 4 }}>
              <Link
                to="/browse"
                style={{
                  fontSize: 13,
                  color: 'var(--mist)',
                  textDecoration: 'none',
                  borderBottom: '1px solid transparent',
                  transition: 'color 0.15s ease, border-color 0.15s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.borderBottomColor = 'var(--ink)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--mist)'; e.currentTarget.style.borderBottomColor = 'transparent' }}
              >
                Continue as guest →
              </Link>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: 11,
  fontWeight: 700,
  color: 'var(--slate)',
  marginBottom: 6,
  textTransform: 'uppercase',
  letterSpacing: 0.5,
}

const inputStyle = {
  width: '100%',
  height: 44,
  borderRadius: 10,
  border: '1.5px solid var(--smoke)',
  background: '#fff',
  color: 'var(--ink)',
  paddingLeft: 14,
  paddingRight: 14,
  fontSize: 14,
}
