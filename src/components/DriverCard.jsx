import { useIsMobile } from '../hooks/useIsMobile.js'

export default function DriverCard() {
  const isMobile = useIsMobile()

  return (
    <div style={{
      background: '#fff',
      border: '1px solid var(--smoke)',
      borderRadius: 16,
      padding: '18px 20px',
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: isMobile ? 'flex-start' : 'center',
      gap: 16,
    }}>
      {/* Top row on mobile: avatar + info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 0 }}>
        {/* Avatar */}
        <div style={{
          width: 50,
          height: 50,
          borderRadius: '50%',
          background: 'var(--ink)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 18,
          color: '#fff',
          letterSpacing: 1,
          flexShrink: 0,
        }}>
          DM
        </div>

        {/* Info */}
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)', marginBottom: 3 }}>
            David M.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 3 }}>
            <span style={{ color: '#F5A623', fontSize: 13 }}>★ 4.9</span>
            <span style={{
              fontSize: 11,
              color: 'var(--mist)',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              2019 Honda CR-V · Grey
            </span>
          </div>
          <div style={{
            fontSize: 11,
            color: 'var(--mist)',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            BPXM 447
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div style={{
        display: 'flex',
        gap: 8,
        flexShrink: 0,
        width: isMobile ? '100%' : 'auto',
      }}>
        <button
          className="ghost-btn"
          style={{
            flex: isMobile ? 1 : 'none',
            padding: '9px 16px',
            borderRadius: 999,
            border: '1.5px solid var(--smoke)',
            background: 'transparent',
            color: 'var(--ink)',
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          📞 Call
        </button>
        <button
          className="ghost-btn"
          style={{
            flex: isMobile ? 1 : 'none',
            padding: '9px 16px',
            borderRadius: 999,
            border: '1.5px solid var(--smoke)',
            background: 'transparent',
            color: 'var(--ink)',
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          💬 Text
        </button>
      </div>
    </div>
  )
}
