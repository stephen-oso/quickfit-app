import { Link, useLocation } from 'react-router-dom'
import { PRODUCTS } from '../data.js'
import { useIsMobile } from '../hooks/useIsMobile.js'
import ProgressTracker from '../components/ProgressTracker.jsx'
import MapMock from '../components/MapMock.jsx'
import DriverCard from '../components/DriverCard.jsx'

const STEPS = ['Placed', 'Confirmed', 'In Transit', 'Near You', 'Delivered']
const CURRENT_STEP = 2  // 0-indexed → "In Transit"
const PROGRESS_PCT = 62

const FALLBACK_ITEMS = PRODUCTS.slice(0, 3).map(p => ({ ...p, qty: 1 }))

export default function Tracking() {
  const location   = useLocation()
  const isMobile   = useIsMobile()
  const orderItems = location.state?.items?.length > 0
    ? location.state.items
    : FALLBACK_ITEMS

  const subtotal   = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0)
  const orderNumber = '#QF-2894'
  const storeName   = orderItems[0]?.store || 'Ferguson Supply'

  return (
    <div style={{
      background: 'var(--fog)',
      minHeight: '100vh',
      padding: '0 0 60px',
    }}>
      {/* Top bar */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid var(--smoke)',
        padding: '0 32px',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}>
        <Link
          to="/browse"
          style={{
            textDecoration: 'none',
            color: 'var(--ink)',
            fontSize: 14,
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          ← Back to shop
        </Link>
        <div style={{ width: 1, height: 18, background: 'var(--smoke)' }} />
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 22,
          letterSpacing: 1.5,
          color: 'var(--ink)',
        }}>
          QUICK<span style={{ color: 'var(--fire)' }}>FIT</span>
        </div>
      </div>

      {/* Centered content */}
      <div style={{
        maxWidth: 680,
        margin: '0 auto',
        padding: isMobile ? '24px 16px 0' : '36px 24px 0',
      }}>

        {/* Order header */}
        <div style={{
          background: '#fff',
          border: '1px solid var(--smoke)',
          borderRadius: 16,
          padding: '22px 24px',
          marginBottom: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}>
          <div>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 20,
              fontWeight: 500,
              color: 'var(--ink)',
              marginBottom: 5,
            }}>
              {orderNumber}
            </div>
            <div style={{ fontSize: 13, color: 'var(--slate)' }}>
              From <strong>{storeName}</strong>
            </div>
          </div>
          <span style={{
            background: '#FFF8E6',
            color: '#B8860B',
            fontWeight: 700,
            fontSize: 12,
            padding: '5px 12px',
            borderRadius: 999,
            border: '1px solid #F0D97A',
            flexShrink: 0,
          }}>
            In Transit
          </span>
        </div>

        {/* Progress tracker */}
        <div style={{
          background: '#fff',
          border: '1px solid var(--smoke)',
          borderRadius: 16,
          padding: '24px 28px 8px',
          marginBottom: 16,
        }}>
          <ProgressTracker
            steps={STEPS}
            currentStep={CURRENT_STEP}
            progressPct={PROGRESS_PCT}
          />
        </div>

        {/* Map */}
        <div style={{ marginBottom: 16 }}>
          <MapMock />
        </div>

        {/* Driver card */}
        <div style={{ marginBottom: 16 }}>
          <DriverCard />
        </div>

        {/* Order items */}
        <div style={{
          background: '#fff',
          border: '1px solid var(--smoke)',
          borderRadius: 16,
          padding: '22px 24px',
          marginBottom: 20,
        }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 18 }}>
            Order Items
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {orderItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: item.bgColor || 'var(--fog)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  flexShrink: 0,
                }}>
                  {item.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.3 }}>
                    {item.name}
                  </div>
                  <div style={{
                    fontSize: 11,
                    color: 'var(--mist)',
                    fontFamily: "'JetBrains Mono', monospace",
                    marginTop: 2,
                  }}>
                    SKU-{String(item.id).padStart(4, '0')} · Qty {item.qty}
                  </div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', flexShrink: 0 }}>
                  ${(item.price * item.qty).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Total row */}
          <div style={{
            marginTop: 18,
            paddingTop: 16,
            borderTop: '1px solid var(--smoke)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>Subtotal</span>
            <span style={{ fontWeight: 700, fontSize: 17 }}>${subtotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Order more button */}
        <div style={{ textAlign: 'center' }}>
          <Link
            to="/browse"
            style={{
              display: 'inline-block',
              padding: '12px 32px',
              borderRadius: 999,
              border: '1.5px solid var(--smoke)',
              color: 'var(--ink)',
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 600,
              background: '#fff',
              transition: 'border-color 0.15s ease, background 0.15s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--fire)'
              e.currentTarget.style.color = 'var(--fire)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--smoke)'
              e.currentTarget.style.color = 'var(--ink)'
            }}
          >
            + Order more parts
          </Link>
        </div>
      </div>
    </div>
  )
}
