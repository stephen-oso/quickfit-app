import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useIsMobile } from '../hooks/useIsMobile.js'

const MOCK_ORDERS = [
  {
    id: '#QF-2894',
    date: 'Mar 25, 2026',
    summary: '1/2" Ball Valve Brass + 2 more',
    total: 52.47,
    status: 'Delivered',
    store: 'Ferguson Supply',
    items: 3,
  },
  {
    id: '#QF-2751',
    date: 'Mar 18, 2026',
    summary: 'R-410A Refrigerant',
    total: 189.00,
    status: 'Delivered',
    store: 'Wolseley HVAC',
    items: 1,
  },
  {
    id: '#QF-2612',
    date: 'Mar 10, 2026',
    summary: '20A GFCI Outlet + 4 more',
    total: 94.93,
    status: 'Delivered',
    store: 'Home Depot Pro',
    items: 5,
  },
]

export default function Profile() {
  const { user, logout, isAuthenticated } = useAuth()
  const { cartCount } = useCart()
  const navigate  = useNavigate()
  const isMobile  = useIsMobile()

  useEffect(() => {
    if (!isAuthenticated) navigate('/login', { replace: true })
  }, [isAuthenticated])

  if (!user) return null

  const totalSpend = MOCK_ORDERS.reduce((s, o) => s + o.total, 0)
  const totalItems = MOCK_ORDERS.reduce((s, o) => s + o.items, 0)

  function handleLogout() {
    logout()
    navigate('/browse')
  }

  return (
    <div style={{ background: 'var(--fog)', minHeight: '100vh', paddingBottom: 60 }}>
      {/* Top bar */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid var(--smoke)',
        padding: '0 20px',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <Link to="/browse" style={{
          textDecoration: 'none',
          color: 'var(--ink)',
          fontSize: 14,
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          whiteSpace: 'nowrap',
        }}>
          ← Back to shop
        </Link>
        <div style={{ width: 1, height: 18, background: 'var(--smoke)' }} />
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 22,
          letterSpacing: 1.5,
          color: 'var(--ink)',
          flex: 1,
        }}>
          QUICK<span style={{ color: 'var(--fire)' }}>FIT</span>
        </div>
        {cartCount > 0 && (
          <Link to="/checkout" style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            background: 'var(--ink)',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: 999,
            padding: '7px 14px',
            fontSize: 13,
            fontWeight: 600,
          }}>
            <span style={{
              background: 'var(--fire)',
              borderRadius: '50%',
              width: 18, height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              fontWeight: 700,
            }}>
              {cartCount}
            </span>
            Checkout
          </Link>
        )}
      </div>

      {/* Content */}
      <div style={{ maxWidth: 720, margin: '0 auto', padding: isMobile ? '24px 16px 0' : '36px 24px 0' }}>

        {/* ── Profile header card ── */}
        <div style={{
          background: 'var(--ink)',
          borderRadius: 20,
          padding: isMobile ? '28px 20px' : '32px 32px',
          marginBottom: 20,
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Background decoration */}
          <div style={{
            position: 'absolute',
            top: -40,
            right: -40,
            width: 180,
            height: 180,
            borderRadius: '50%',
            background: 'rgba(232, 80, 10, 0.08)',
            pointerEvents: 'none',
          }} />

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, position: 'relative' }}>
            {/* Avatar */}
            <div style={{
              width: isMobile ? 60 : 72,
              height: isMobile ? 60 : 72,
              borderRadius: '50%',
              background: 'var(--fire)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: isMobile ? 22 : 26,
              color: '#fff',
              letterSpacing: 1,
              flexShrink: 0,
              border: '3px solid rgba(255,255,255,0.15)',
            }}>
              {user.initials}
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: isMobile ? 20 : 24,
                fontWeight: 700,
                color: '#fff',
                marginBottom: 6,
                lineHeight: 1.2,
              }}>
                {user.name}
              </div>
              <div style={{ fontSize: 13, color: '#7a9490', marginBottom: 10 }}>
                {user.email}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span style={{
                  background: 'rgba(232,80,10,0.2)',
                  color: '#ffb08a',
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: 999,
                  border: '1px solid rgba(232,80,10,0.3)',
                }}>
                  {user.type === 'Tradesperson' ? '🔧' : '🏠'} {user.type}
                </span>
                <span style={{
                  background: 'rgba(255,255,255,0.07)',
                  color: '#7a9490',
                  fontSize: 11,
                  fontWeight: 500,
                  padding: '3px 10px',
                  borderRadius: 999,
                }}>
                  Member since {user.joinDate}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
          marginBottom: 20,
        }}>
          {[
            { label: 'Orders',       value: MOCK_ORDERS.length, suffix: '' },
            { label: 'Items ordered', value: totalItems,         suffix: '' },
            { label: 'Total spent',  value: `$${totalSpend.toFixed(0)}`, suffix: '' },
          ].map(({ label, value, suffix }) => (
            <div key={label} style={{
              background: '#fff',
              border: '1px solid var(--smoke)',
              borderRadius: 14,
              padding: '16px',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 26,
                letterSpacing: 1,
                color: 'var(--fire)',
                lineHeight: 1,
                marginBottom: 4,
              }}>
                {value}{suffix}
              </div>
              <div style={{ fontSize: 11, color: 'var(--mist)', fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* ── Order history ── */}
        <div style={{
          background: '#fff',
          border: '1px solid var(--smoke)',
          borderRadius: 16,
          padding: '20px 22px',
          marginBottom: 16,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18,
          }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Order History</div>
            <Link
              to="/tracking"
              style={{
                fontSize: 13,
                color: 'var(--fire)',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              Track latest →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {MOCK_ORDERS.map((order, idx) => (
              <div key={order.id}>
                <div style={{
                  display: 'flex',
                  alignItems: isMobile ? 'flex-start' : 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '14px 0',
                  flexDirection: isMobile ? 'column' : 'row',
                }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 13,
                        fontWeight: 500,
                        color: 'var(--ink)',
                      }}>
                        {order.id}
                      </span>
                      <span style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: 'var(--go)',
                        background: 'var(--go-pale)',
                        padding: '2px 8px',
                        borderRadius: 999,
                      }}>
                        ✓ {order.status}
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--slate)', marginBottom: 2 }}>
                      {order.summary}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--mist)' }}>
                      {order.store} · {order.date}
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    flexShrink: 0,
                    width: isMobile ? '100%' : 'auto',
                    justifyContent: isMobile ? 'space-between' : 'flex-end',
                  }}>
                    <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>
                      ${order.total.toFixed(2)}
                    </span>
                    <Link
                      to="/browse"
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: 'var(--ink)',
                        textDecoration: 'none',
                        padding: '7px 14px',
                        borderRadius: 999,
                        border: '1.5px solid var(--smoke)',
                        background: 'var(--fog)',
                        transition: 'border-color 0.15s ease',
                        whiteSpace: 'nowrap',
                      }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--fire)'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--smoke)'}
                    >
                      Reorder
                    </Link>
                  </div>
                </div>
                {idx < MOCK_ORDERS.length - 1 && (
                  <div style={{ height: 1, background: 'var(--smoke)' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Saved address ── */}
        {user.address ? (
          <div style={{
            background: '#fff',
            border: '1px solid var(--smoke)',
            borderRadius: 16,
            padding: '20px 22px',
            marginBottom: 16,
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Saved Address</div>
              <button style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 500,
                color: 'var(--fire)',
                fontFamily: "'Instrument Sans', sans-serif",
              }}>
                Edit
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'var(--fire-pale)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                flexShrink: 0,
              }}>
                📍
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{user.name}</div>
                <div style={{ fontSize: 13, color: 'var(--slate)', lineHeight: 1.5 }}>{user.address}</div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{
            background: '#fff',
            border: '1.5px dashed var(--smoke)',
            borderRadius: 16,
            padding: '20px 22px',
            marginBottom: 16,
            textAlign: 'center',
            cursor: 'pointer',
          }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>📍</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--slate)' }}>Add a delivery address</div>
            <div style={{ fontSize: 12, color: 'var(--mist)', marginTop: 4 }}>Save your address for faster checkout</div>
          </div>
        )}

        {/* ── Account settings ── */}
        <div style={{
          background: '#fff',
          border: '1px solid var(--smoke)',
          borderRadius: 16,
          padding: '20px 22px',
          marginBottom: 20,
        }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Account</div>
          {[
            { icon: '📧', label: 'Email address',    value: user.email },
            { icon: '📱', label: 'Phone number',     value: user.phone || 'Not set' },
            { icon: '🔒', label: 'Password',         value: '••••••••' },
          ].map(({ icon, label, value }) => (
            <div key={label} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: '1px solid var(--smoke)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 16 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--mist)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.4 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink)', marginTop: 2 }}>{value}</div>
                </div>
              </div>
              <button style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--fire)',
                fontFamily: "'Instrument Sans', sans-serif",
              }}>
                Edit
              </button>
            </div>
          ))}
          {/* Last row — no border */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 12,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 16 }}>👤</span>
              <div>
                <div style={{ fontSize: 11, color: 'var(--mist)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.4 }}>
                  Account type
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink)', marginTop: 2 }}>{user.type}</div>
              </div>
            </div>
            <button style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--fire)',
              fontFamily: "'Instrument Sans', sans-serif",
            }}>
              Change
            </button>
          </div>
        </div>

        {/* ── Sign out ── */}
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: 999,
            border: '1.5px solid var(--smoke)',
            background: '#fff',
            color: 'var(--slate)',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'border-color 0.15s ease, color 0.15s ease, background 0.15s ease',
            fontFamily: "'Instrument Sans', sans-serif",
            marginBottom: 12,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = '#e05050'
            e.currentTarget.style.color = '#C0392B'
            e.currentTarget.style.background = '#FFF5F5'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--smoke)'
            e.currentTarget.style.color = 'var(--slate)'
            e.currentTarget.style.background = '#fff'
          }}
        >
          Sign Out
        </button>

        <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--mist)', paddingBottom: 20 }}>
          QuickFit · GTA On-Demand Parts Delivery
        </div>
      </div>
    </div>
  )
}
