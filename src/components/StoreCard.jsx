export default function StoreCard({ store }) {
  const stars = Math.round(store.rating)

  return (
    <div
      className="store-card"
      style={{
        background: '#fff',
        border: '1px solid var(--smoke)',
        borderRadius: 16,
        padding: '20px',
      }}
    >
      {/* Header row */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: 12,
        gap: 12,
      }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.3 }}>
          {store.name}
        </div>
        <span style={{
          fontSize: 11,
          fontWeight: 700,
          color: store.open ? 'var(--go)' : 'var(--mist)',
          background: store.open ? 'var(--go-pale)' : 'var(--smoke)',
          padding: '3px 10px',
          borderRadius: 999,
          flexShrink: 0,
          marginTop: 1,
        }}>
          {store.open ? 'Open' : 'Closed'}
        </span>
      </div>

      {/* Distance + ETA */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
      }}>
        <span style={{ fontSize: 13, color: 'var(--mist)' }}>📍 {store.distance}</span>
        <span style={{ fontSize: 13, color: 'var(--go)', fontWeight: 600 }}>⚡ {store.eta}</span>
      </div>

      {/* Rating */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 10,
      }}>
        <div style={{ display: 'flex', gap: 1 }}>
          {[1,2,3,4,5].map(i => (
            <span key={i} style={{ fontSize: 13, color: i <= stars ? '#F5A623' : 'var(--smoke)' }}>
              ★
            </span>
          ))}
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
          {store.rating.toFixed(1)}
        </span>
      </div>

      {/* Hours */}
      <div style={{
        fontSize: 12,
        color: 'var(--slate)',
        marginBottom: 14,
      }}>
        🕐 {store.hours}
      </div>

      {/* Category chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {store.categories.map(cat => (
          <span
            key={cat}
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: 'var(--slate)',
              background: 'var(--fog)',
              border: '1px solid var(--smoke)',
              padding: '3px 10px',
              borderRadius: 999,
            }}
          >
            {cat}
          </span>
        ))}
      </div>
    </div>
  )
}
