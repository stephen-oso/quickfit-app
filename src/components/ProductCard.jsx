import { useState } from 'react'

export default function ProductCard({ product, onAdd }) {
  const [adding, setAdding] = useState(false)

  function handleAdd(e) {
    e.stopPropagation()
    setAdding(true)
    setTimeout(() => setAdding(false), 210)
    onAdd(product)
  }

  return (
    <div
      className={`product-card${adding ? ' adding' : ''}`}
      style={{
        background: '#fff',
        border: '1px solid var(--smoke)',
        borderRadius: 16,
        padding: '16px 14px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        position: 'relative',
        minHeight: 200,
      }}
    >
      {/* Emoji icon */}
      <div style={{
        width: 52,
        height: 52,
        borderRadius: 12,
        background: product.bgColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        flexShrink: 0,
      }}>
        {product.emoji}
      </div>

      {/* Name */}
      <div style={{
        fontSize: 14,
        fontWeight: 600,
        color: 'var(--ink)',
        lineHeight: 1.35,
        flex: 1,
      }}>
        {product.name}
      </div>

      {/* Store */}
      <div style={{
        fontSize: 12,
        color: 'var(--mist)',
        fontWeight: 400,
      }}>
        {product.store}
      </div>

      {/* Price row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 'auto',
      }}>
        <div>
          <div style={{
            fontSize: 16,
            fontWeight: 700,
            color: 'var(--ink)',
            lineHeight: 1,
            marginBottom: 4,
          }}>
            ${product.price.toFixed(2)}
          </div>
          <div style={{
            fontSize: 12,
            color: 'var(--go)',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}>
            <span>⚡</span>
            <span>{product.eta}</span>
          </div>
        </div>

        {/* Add button */}
        <button
          className="add-btn"
          onClick={handleAdd}
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: 'var(--fire)',
            color: '#fff',
            fontSize: 20,
            fontWeight: 400,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            lineHeight: 1,
            paddingBottom: 1,
            flexShrink: 0,
          }}
        >
          +
        </button>
      </div>
    </div>
  )
}
