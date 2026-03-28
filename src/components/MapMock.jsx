export default function MapMock() {
  return (
    <div style={{
      position: 'relative',
      height: 280,
      borderRadius: 16,
      overflow: 'hidden',
      background: '#D8EDD8',
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.55) 1.5px, transparent 1.5px),
        linear-gradient(90deg, rgba(255,255,255,0.55) 1.5px, transparent 1.5px)
      `,
      backgroundSize: '60px 60px',
      border: '1px solid #c4ddc4',
    }}>
      {/* Thicker "main road" overlays */}
      <div style={{
        position: 'absolute',
        top: '38%',
        left: 0,
        right: 0,
        height: 6,
        background: 'rgba(255,255,255,0.8)',
        borderRadius: 3,
      }} />
      <div style={{
        position: 'absolute',
        left: '42%',
        top: 0,
        bottom: 0,
        width: 6,
        background: 'rgba(255,255,255,0.8)',
        borderRadius: 3,
      }} />

      {/* ETA badge */}
      <div style={{
        position: 'absolute',
        top: 14,
        right: 14,
        background: '#fff',
        borderRadius: 999,
        padding: '6px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        boxShadow: '0 2px 10px rgba(0,0,0,0.14)',
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--go)',
        zIndex: 2,
      }}>
        <span style={{ fontSize: 14 }}>⚡</span>
        14 min
      </div>

      {/* Store pin — top-left area */}
      <div style={{
        position: 'absolute',
        top: '22%',
        left: '14%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 2,
      }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: '50% 50% 50% 0',
          transform: 'rotate(-45deg)',
          background: 'var(--ink)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{ transform: 'rotate(45deg)', fontSize: 14 }}>🏪</span>
        </div>
        <div style={{
          marginTop: 4,
          background: 'var(--ink)',
          color: '#fff',
          fontSize: 10,
          fontWeight: 600,
          padding: '2px 7px',
          borderRadius: 999,
          whiteSpace: 'nowrap',
        }}>
          Ferguson
        </div>
      </div>

      {/* Driver pin — mid area, animated */}
      <div
        className="driver-pin"
        style={{
          position: 'absolute',
          top: '42%',
          left: '38%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 3,
        }}
      >
        <div style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: 'var(--go)',
          boxShadow: '0 2px 10px rgba(26, 158, 106, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 18,
          border: '3px solid #fff',
        }}>
          🚗
        </div>
        <div style={{
          marginTop: 4,
          background: 'var(--go)',
          color: '#fff',
          fontSize: 10,
          fontWeight: 700,
          padding: '2px 8px',
          borderRadius: 999,
          whiteSpace: 'nowrap',
        }}>
          David M.
        </div>
      </div>

      {/* Destination pin — bottom-right area */}
      <div style={{
        position: 'absolute',
        top: '58%',
        left: '66%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 2,
      }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: '50% 50% 50% 0',
          transform: 'rotate(-45deg)',
          background: 'var(--fire)',
          boxShadow: '0 2px 8px rgba(232, 80, 10, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{ transform: 'rotate(45deg)', fontSize: 14 }}>🏠</span>
        </div>
        <div style={{
          marginTop: 4,
          background: 'var(--fire)',
          color: '#fff',
          fontSize: 10,
          fontWeight: 600,
          padding: '2px 7px',
          borderRadius: 999,
          whiteSpace: 'nowrap',
        }}>
          2847 Jane St
        </div>
      </div>

      {/* Dotted route line */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}
        viewBox="0 0 400 280"
        preserveAspectRatio="none"
      >
        <path
          d="M 56 78 Q 140 78 170 130 Q 200 165 264 178"
          fill="none"
          stroke="var(--fire)"
          strokeWidth="2.5"
          strokeDasharray="6 5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </div>
  )
}
