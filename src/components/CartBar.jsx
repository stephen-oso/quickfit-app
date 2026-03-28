import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useIsMobile } from '../hooks/useIsMobile.js'

export default function CartBar() {
  const { items, cartCount, cartTotal } = useCart()
  const navigate  = useNavigate()
  const isMobile  = useIsMobile()

  const summaryText = items.length === 1
    ? items[0].name
    : `${cartCount} item${cartCount !== 1 ? 's' : ''}`

  return (
    <div
      className="cart-bar-animate"
      style={{
        position: 'fixed',
        bottom: 0,
        left: isMobile ? 0 : 240,
        right: 0,
        background: 'var(--ink)',
        borderTop: '1px solid #1c2420',
        padding: isMobile ? '13px 16px' : '13px 28px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        zIndex: 90,
      }}
    >
      {/* Badge + summary */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
        <div style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: 'var(--fire)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 12,
          fontWeight: 700,
          color: '#fff',
          flexShrink: 0,
        }}>
          {cartCount}
        </div>
        <span style={{
          color: '#bfcdc8',
          fontSize: 14,
          fontWeight: 500,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {summaryText}
        </span>
      </div>

      {/* Total */}
      <span style={{ color: '#fff', fontSize: 16, fontWeight: 700, flexShrink: 0 }}>
        ${cartTotal.toFixed(2)}
      </span>

      {/* Checkout */}
      <button
        onClick={() => navigate('/checkout')}
        style={{
          background: 'var(--fire)',
          color: '#fff',
          border: 'none',
          borderRadius: 999,
          padding: '10px 20px',
          fontSize: 14,
          fontWeight: 600,
          cursor: 'pointer',
          flexShrink: 0,
          transition: 'background 0.15s ease',
          fontFamily: "'Instrument Sans', sans-serif",
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--fire-dark)'}
        onMouseLeave={e => e.currentTarget.style.background = 'var(--fire)'}
      >
        Checkout →
      </button>
    </div>
  )
}
