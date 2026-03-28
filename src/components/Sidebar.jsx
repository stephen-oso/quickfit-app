import { CATEGORIES, STORES } from '../data.js'

const DELIVERY_OPTIONS = [
  { value: 'all', label: 'All speeds' },
  { value: '30',  label: 'Under 30 min' },
  { value: '45',  label: 'Under 45 min' },
]

const CATEGORY_ICONS = {
  All:        '🏪',
  Plumbing:   '🔧',
  Electrical: '⚡',
  HVAC:       '❄️',
  Gas:        '🔥',
  Drywall:    '🪣',
  Tools:      '🔨',
  Safety:     '🦺',
}

export default function Sidebar({
  activeCategory,
  onCategoryChange,
  deliveryFilter,
  onDeliveryChange,
  isMobile = false,
  isOpen   = false,
  onClose,
}) {
  const desktopStyle = {
    position: 'fixed',
    top: 60,
    left: 0,
    width: 240,
    height: 'calc(100vh - 60px)',
    zIndex: 95,
  }

  const mobileStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: 280,
    height: '100vh',
    zIndex: 110,
    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'transform 0.3s ease',
  }

  return (
    <aside
      className="no-scrollbar"
      style={{
        ...(isMobile ? mobileStyle : desktopStyle),
        overflowY: 'auto',
        background: '#fff',
        borderRight: '1px solid var(--smoke)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Mobile header */}
      {isMobile && (
        <div style={{
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          borderBottom: '1px solid var(--smoke)',
          flexShrink: 0,
        }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--ink)' }}>Filters</span>
          <button
            onClick={onClose}
            style={{
              background: 'var(--fog)',
              border: 'none',
              width: 32,
              height: 32,
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: 16,
              color: 'var(--slate)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 0 40px' }} className="no-scrollbar">

        {/* Categories */}
        <div style={{ padding: '0 14px', marginBottom: 8 }}>
          <div style={sectionLabel}>Categories</div>
          {CATEGORIES.map(cat => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                onClick={() => { onCategoryChange(cat); isMobile && onClose && onClose() }}
                className="sidebar-cat"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  width: '100%',
                  padding: '9px 10px 9px 12px',
                  borderRadius: 8,
                  background: active ? 'var(--fire-pale)' : 'transparent',
                  color: active ? 'var(--fire)' : 'var(--ink)',
                  fontSize: 14,
                  fontWeight: active ? 600 : 400,
                  borderLeft: active ? '3px solid var(--fire)' : '3px solid transparent',
                  marginBottom: 2,
                }}
              >
                <span style={{ fontSize: 15, lineHeight: 1, flexShrink: 0 }}>
                  {CATEGORY_ICONS[cat]}
                </span>
                {cat}
              </button>
            )
          })}
        </div>

        <div style={divider} />

        {/* Delivery speed */}
        <div style={{ padding: '0 14px', marginBottom: 8 }}>
          <div style={sectionLabel}>Delivery Speed</div>
          {DELIVERY_OPTIONS.map(opt => (
            <label
              key={opt.value}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                padding: '8px 12px',
                borderRadius: 8,
                background: deliveryFilter === opt.value ? 'var(--fire-pale)' : 'transparent',
                cursor: 'pointer',
                marginBottom: 2,
                transition: 'background 0.15s ease',
              }}
            >
              <input
                type="radio"
                name="delivery-speed"
                value={opt.value}
                checked={deliveryFilter === opt.value}
                onChange={() => onDeliveryChange(opt.value)}
                style={{ accentColor: 'var(--fire)', width: 14, height: 14 }}
              />
              <span style={{
                fontSize: 14,
                color: deliveryFilter === opt.value ? 'var(--fire)' : 'var(--ink)',
                fontWeight: deliveryFilter === opt.value ? 600 : 400,
              }}>
                {opt.label}
              </span>
            </label>
          ))}
        </div>

        <div style={divider} />

        {/* Nearby stores */}
        <div style={{ padding: '0 14px' }}>
          <div style={sectionLabel}>Nearby Stores</div>
          {STORES.map(store => (
            <div
              key={store.id}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                marginBottom: 6,
                background: 'var(--fog)',
                border: '1px solid var(--smoke)',
              }}
            >
              <div style={{
                fontWeight: 600,
                fontSize: 13,
                color: 'var(--ink)',
                marginBottom: 5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 4,
              }}>
                <span style={{ lineHeight: 1.3 }}>{store.name}</span>
                <span style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: store.open ? 'var(--go)' : 'var(--mist)',
                  background: store.open ? 'var(--go-pale)' : 'var(--smoke)',
                  padding: '2px 7px',
                  borderRadius: 999,
                  flexShrink: 0,
                }}>
                  {store.open ? 'Open' : 'Closed'}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 11, color: 'var(--mist)' }}>{store.distance}</span>
                <span style={{ fontSize: 11, color: 'var(--go)', fontWeight: 600 }}>⚡ {store.eta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}

const sectionLabel = {
  fontSize: 10,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: 1,
  color: 'var(--mist)',
  marginBottom: 10,
  paddingLeft: 4,
}

const divider = {
  height: 1,
  background: 'var(--smoke)',
  margin: '16px 0',
}
