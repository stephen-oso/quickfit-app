import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useIsMobile } from '../hooks/useIsMobile.js'

export default function Nav({ searchValue = '', onSearchChange, onMenuOpen }) {
  const { user, isAuthenticated } = useAuth()
  const isMobile = useIsMobile(640)

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      height: 60,
      background: 'var(--ink)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: 12,
      borderBottom: '1px solid #1c2420',
    }}>
      {/* Mobile filter button */}
      {isMobile && onMenuOpen && (
        <button
          onClick={onMenuOpen}
          style={{
            background: '#182018',
            border: '1px solid #2c3830',
            borderRadius: 8,
            width: 36,
            height: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: 16,
            color: '#c4d0cc',
            flexShrink: 0,
          }}
        >
          ≡
        </button>
      )}

      {/* Logo */}
      <Link to="/browse" style={{ textDecoration: 'none', flexShrink: 0 }}>
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 26,
          letterSpacing: 1.5,
          color: '#fff',
          userSelect: 'none',
        }}>
          QUICK<span style={{ color: 'var(--fire)' }}>FIT</span>
        </div>
      </Link>

      {/* Search */}
      <div style={{ flex: 1, position: 'relative', minWidth: 0 }}>
        <span style={{
          position: 'absolute',
          left: 12,
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 13,
          pointerEvents: 'none',
          color: 'var(--mist)',
        }}>
          🔍
        </span>
        <input
          type="text"
          placeholder={isMobile ? 'Search parts...' : 'Search parts, SKUs, tools...'}
          value={searchValue}
          onChange={e => onSearchChange && onSearchChange(e.target.value)}
          className="nav-search"
          style={{
            width: '100%',
            height: 38,
            borderRadius: 999,
            border: '1.5px solid #2c3830',
            background: '#182018',
            color: '#fff',
            paddingLeft: 36,
            paddingRight: 12,
            fontSize: 14,
          }}
        />
      </div>

      {/* Location chip — desktop only */}
      {!isMobile && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: '#182018',
          border: '1px solid #2c3830',
          borderRadius: 999,
          padding: '7px 14px',
          cursor: 'pointer',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 12 }}>📍</span>
          <span style={{ color: '#c4d0cc', fontSize: 13, fontWeight: 500 }}>Vaughan, ON</span>
          <span style={{ color: 'var(--mist)', fontSize: 11, marginLeft: 1 }}>▾</span>
        </div>
      )}

      {/* Profile / Sign in */}
      {isAuthenticated ? (
        <Link
          to="/profile"
          style={{ textDecoration: 'none', flexShrink: 0 }}
          title={user.name}
        >
          <div style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: 'var(--fire)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 13,
            color: '#fff',
            letterSpacing: 0.5,
            border: '2px solid rgba(255,255,255,0.15)',
            transition: 'border-color 0.15s ease, transform 0.15s ease',
            cursor: 'pointer',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.transform = 'scale(1.05)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)' }}
          >
            {user.initials}
          </div>
        </Link>
      ) : (
        <Link
          to="/login"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: 'var(--fire)',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: 999,
            padding: isMobile ? '7px 12px' : '7px 16px',
            fontSize: 13,
            fontWeight: 600,
            flexShrink: 0,
            transition: 'background 0.15s ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--fire-dark)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--fire)'}
        >
          {isMobile ? '👤' : '👤 Sign in'}
        </Link>
      )}
    </nav>
  )
}
