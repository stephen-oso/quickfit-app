import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useIsMobile } from '../hooks/useIsMobile.js'

const DELIVERY_SPEEDS = [
  { id: 'standard', label: 'Standard', desc: '45 – 60 min', price: 0    },
  { id: 'express',  label: 'Express',  desc: '25 – 35 min', price: 4.99 },
  { id: 'rush',     label: 'Rush',     desc: '15 – 20 min', price: 8.99 },
]

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart()
  const navigate  = useNavigate()
  const isMobile  = useIsMobile()

  const [delivery,    setDelivery]    = useState('standard')
  const [cardNumber,  setCardNumber]  = useState('')
  const [expiry,      setExpiry]      = useState('')
  const [cvv,         setCvv]         = useState('')

  const selectedSpeed = DELIVERY_SPEEDS.find(s => s.id === delivery)
  const deliveryFee   = selectedSpeed.price
  const hst           = (cartTotal + deliveryFee) * 0.13
  const total         = cartTotal + deliveryFee + hst

  function formatCard(val) {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  }
  function formatExpiry(val) {
    const clean = val.replace(/\D/g, '').slice(0, 4)
    return clean.length >= 3 ? `${clean.slice(0, 2)} / ${clean.slice(2)}` : clean
  }

  function handlePlaceOrder() {
    const orderItems    = [...items]
    const orderSubtotal = cartTotal
    clearCart()
    navigate('/tracking', { state: { items: orderItems, subtotal: orderSubtotal, speed: selectedSpeed } })
  }

  const summaryPanel = (
    <div style={{
      background: '#fff',
      border: '1px solid var(--smoke)',
      borderRadius: 16,
      padding: '22px 24px',
    }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Order Summary</div>

      {/* Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
        {items.length === 0 ? (
          <div style={{ fontSize: 13, color: 'var(--mist)', textAlign: 'center', padding: '12px 0' }}>
            Your cart is empty
          </div>
        ) : (
          items.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.3 }}>
                  {item.name}
                </div>
                <div style={{ fontSize: 12, color: 'var(--mist)', marginTop: 2 }}>Qty {item.qty}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
                ${(item.price * item.qty).toFixed(2)}
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{ height: 1, background: 'var(--smoke)', marginBottom: 16 }} />

      {/* Totals */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        <div style={rowStyle}>
          <span style={{ color: 'var(--slate)', fontSize: 13 }}>Subtotal</span>
          <span style={{ fontSize: 13 }}>${cartTotal.toFixed(2)}</span>
        </div>
        <div style={rowStyle}>
          <span style={{ color: 'var(--slate)', fontSize: 13 }}>Delivery</span>
          <span style={{ fontSize: 13, color: deliveryFee === 0 ? 'var(--go)' : 'var(--ink)' }}>
            {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
          </span>
        </div>
        <div style={rowStyle}>
          <span style={{ color: 'var(--slate)', fontSize: 13 }}>HST (13%)</span>
          <span style={{ fontSize: 13 }}>${hst.toFixed(2)}</span>
        </div>
        <div style={{ height: 1, background: 'var(--smoke)' }} />
        <div style={rowStyle}>
          <span style={{ fontWeight: 700, fontSize: 15 }}>Total</span>
          <span style={{ fontWeight: 700, fontSize: 17 }}>${total.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={handlePlaceOrder}
        disabled={items.length === 0}
        style={{
          width: '100%',
          padding: '14px',
          background: items.length === 0 ? 'var(--smoke)' : 'var(--fire)',
          color: items.length === 0 ? 'var(--mist)' : '#fff',
          border: 'none',
          borderRadius: 999,
          fontSize: 15,
          fontWeight: 700,
          cursor: items.length === 0 ? 'not-allowed' : 'pointer',
          transition: 'background 0.15s ease',
          fontFamily: "'Instrument Sans', sans-serif",
        }}
        onMouseEnter={e => { if (items.length > 0) e.currentTarget.style.background = 'var(--fire-dark)' }}
        onMouseLeave={e => { if (items.length > 0) e.currentTarget.style.background = 'var(--fire)' }}
      >
        Place Order →
      </button>

      <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: 'var(--mist)' }}>
        🔒 Secure checkout · SSL encrypted
      </div>
    </div>
  )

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
        }}>
          QUICK<span style={{ color: 'var(--fire)' }}>FIT</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: isMobile ? '24px 16px 0' : '36px 24px 0' }}>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: isMobile ? 28 : 32,
          letterSpacing: 1,
          marginBottom: 24,
          color: 'var(--ink)',
        }}>
          Checkout
        </h1>

        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: 24,
          alignItems: 'flex-start',
        }}>
          {/* ── Forms ── */}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>

            {/* Address */}
            <div style={card}>
              <div style={cardTitle}><span>📍</span> Delivery Address</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={label}>First Name</label>
                    <input className="form-input" defaultValue="Mike" style={input} />
                  </div>
                  <div>
                    <label style={label}>Last Name</label>
                    <input className="form-input" defaultValue="Chen" style={input} />
                  </div>
                </div>
                <div>
                  <label style={label}>Street Address</label>
                  <input className="form-input" defaultValue="2847 Jane Street" style={input} />
                </div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr 1fr' : '1fr 0.4fr 0.8fr',
                  gap: 12,
                }}>
                  <div>
                    <label style={label}>City</label>
                    <input className="form-input" defaultValue="Vaughan" style={input} />
                  </div>
                  <div>
                    <label style={label}>Province</label>
                    <input className="form-input" defaultValue="ON" style={input} />
                  </div>
                  <div>
                    <label style={label}>Postal Code</label>
                    <input className="form-input" defaultValue="L4K 2G3" style={input} />
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery speed */}
            <div style={card}>
              <div style={cardTitle}><span>⚡</span> Delivery Speed</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {DELIVERY_SPEEDS.map(speed => {
                  const active = delivery === speed.id
                  return (
                    <label
                      key={speed.id}
                      className="delivery-opt"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '13px 16px',
                        borderRadius: 12,
                        border: `1.5px solid ${active ? 'var(--fire)' : 'var(--smoke)'}`,
                        background: active ? 'var(--fire-pale)' : '#fff',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <input
                          type="radio"
                          name="delivery-speed"
                          value={speed.id}
                          checked={active}
                          onChange={() => setDelivery(speed.id)}
                          style={{ accentColor: 'var(--fire)', width: 16, height: 16 }}
                        />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>
                            {speed.label}
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--mist)', marginTop: 2 }}>
                            {speed.desc}
                          </div>
                        </div>
                      </div>
                      <div style={{
                        fontWeight: 700,
                        fontSize: 15,
                        color: active ? 'var(--fire)' : 'var(--ink)',
                        flexShrink: 0,
                        marginLeft: 8,
                      }}>
                        {speed.price === 0 ? 'Free' : `$${speed.price.toFixed(2)}`}
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>

            {/* Payment */}
            <div style={card}>
              <div style={cardTitle}><span>💳</span> Payment</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={label}>Card Number</label>
                  <input
                    className="form-input"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={e => setCardNumber(formatCard(e.target.value))}
                    maxLength={19}
                    style={{ ...input, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={label}>Expiry</label>
                    <input
                      className="form-input"
                      placeholder="MM / YY"
                      value={expiry}
                      onChange={e => setExpiry(formatExpiry(e.target.value))}
                      maxLength={7}
                      style={{ ...input, fontFamily: "'JetBrains Mono', monospace" }}
                    />
                  </div>
                  <div>
                    <label style={label}>CVV</label>
                    <input
                      className="form-input"
                      placeholder="•••"
                      value={cvv}
                      onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      type="password"
                      maxLength={4}
                      style={{ ...input, fontFamily: "'JetBrains Mono', monospace" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Summary inline on mobile */}
            {isMobile && summaryPanel}
          </div>

          {/* ── Sticky summary (desktop only) ── */}
          {!isMobile && (
            <div style={{ width: 340, flexShrink: 0, position: 'sticky', top: 80 }}>
              {summaryPanel}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const card = {
  background: '#fff',
  border: '1px solid var(--smoke)',
  borderRadius: 16,
  padding: '20px 22px',
}

const cardTitle = {
  fontWeight: 700,
  fontSize: 15,
  marginBottom: 18,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  color: 'var(--ink)',
}

const label = {
  display: 'block',
  fontSize: 11,
  fontWeight: 700,
  color: 'var(--slate)',
  marginBottom: 6,
  textTransform: 'uppercase',
  letterSpacing: 0.5,
}

const input = {
  width: '100%',
  height: 42,
  borderRadius: 10,
  border: '1.5px solid var(--smoke)',
  background: 'var(--fog)',
  color: 'var(--ink)',
  paddingLeft: 12,
  paddingRight: 12,
  fontSize: 14,
}

const rowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}
