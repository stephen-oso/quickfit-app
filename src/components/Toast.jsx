export default function Toast() {
  return (
    <div
      className="toast-animate"
      style={{
        position: 'fixed',
        bottom: 80,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--ink)',
        color: '#fff',
        borderRadius: 999,
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        zIndex: 200,
        fontSize: 14,
        fontWeight: 500,
        whiteSpace: 'nowrap',
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        border: '1px solid #2c3830',
      }}
    >
      <span style={{
        width: 18,
        height: 18,
        borderRadius: '50%',
        background: 'var(--go)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        fontWeight: 700,
        flexShrink: 0,
      }}>
        ✓
      </span>
      Item added to cart
    </div>
  )
}
