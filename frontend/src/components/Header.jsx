const NAV = ['Overview', 'Reports', 'Settings'];

export default function Header() {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(240, 244, 255, 0.92)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #bfdbfe',
    }}>
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 40px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: 21,
            letterSpacing: '-0.5px',
            color: '#0f172a',
          }}>
            folio
          </span>
          <span style={{
            color: '#1a56db',
            fontSize: 30,
            lineHeight: 1,
            marginTop: -3,
            display: 'inline-block',
          }}>
            .
          </span>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          {NAV.map((item, i) => (
            <a
              key={item}
              href="#"
              onClick={e => e.preventDefault()}
              style={{
                color: i === 0 ? '#0f172a' : '#94a3b8',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: i === 0 ? 600 : 400,
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.02em',
                transition: 'color 0.15s ease',
                position: 'relative',
              }}
            >
              {item}
              {i === 0 && (
                <span style={{
                  position: 'absolute',
                  bottom: -4,
                  left: 0,
                  right: 0,
                  height: 1.5,
                  background: '#1a56db',
                  borderRadius: 1,
                }} />
              )}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
