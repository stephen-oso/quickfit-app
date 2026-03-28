export default function ProgressTracker({ steps, currentStep, progressPct }) {
  return (
    <div style={{ position: 'relative', padding: '0 0 36px' }}>
      {/* Background line */}
      <div style={{
        position: 'absolute',
        top: 16,
        left: 'calc(10%)',
        width: '80%',
        height: 3,
        background: 'var(--smoke)',
        borderRadius: 999,
        zIndex: 0,
      }}>
        {/* Progress fill */}
        <div style={{
          height: '100%',
          width: `${progressPct}%`,
          background: 'var(--fire)',
          borderRadius: 999,
          transition: 'width 0.6s ease',
        }} />
      </div>

      {/* Steps */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        position: 'relative',
        zIndex: 1,
      }}>
        {steps.map((label, i) => {
          const done   = i < currentStep
          const active = i === currentStep
          const pending = i > currentStep

          return (
            <div
              key={label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flex: 1,
              }}
            >
              {/* Dot */}
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: done ? 'var(--fire)' : '#fff',
                border: done
                  ? '2.5px solid var(--fire)'
                  : active
                    ? '2.5px solid var(--fire)'
                    : '2px solid var(--smoke)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: active ? '0 0 0 4px rgba(232, 80, 10, 0.15)' : 'none',
                transition: 'all 0.3s ease',
              }}>
                {done && (
                  <span style={{ color: '#fff', fontSize: 13, fontWeight: 700, lineHeight: 1 }}>✓</span>
                )}
                {active && (
                  <div
                    className="pulse-dot"
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: 'var(--fire)',
                    }}
                  />
                )}
                {pending && (
                  <div style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--smoke)',
                  }} />
                )}
              </div>

              {/* Label */}
              <div style={{
                marginTop: 10,
                fontSize: 11,
                fontWeight: active ? 700 : done ? 500 : 400,
                color: active ? 'var(--ink)' : done ? 'var(--slate)' : 'var(--mist)',
                textAlign: 'center',
                lineHeight: 1.3,
              }}>
                {label}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
