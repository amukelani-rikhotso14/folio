const FILTERS = [
  { label: 'All',          value: 'all' },
  { label: 'Active',       value: 'active' },
  { label: 'Growth',       value: 'growth' },
  { label: 'Early Stage',  value: 'early' },
];

export default function FilterBar({ filter, setFilter, onAdd }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', gap: 8 }}>
        {FILTERS.map(f => {
          const active = filter === f.value;
          return (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              style={{
                padding: '8px 18px',
                borderRadius: 100,
                border: active
                  ? '1px solid #1a56db'
                  : '1px solid #bfdbfe',
                background: active
                  ? 'rgba(26,86,219,0.08)'
                  : 'transparent',
                color: active
                  ? '#1a56db'
                  : '#94a3b8',
                fontFamily: 'Inter, sans-serif',
                fontSize: 13,
                fontWeight: active ? 600 : 400,
                transition: 'all 0.15s ease',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <button
        onClick={onAdd}
        style={{
          padding: '10px 24px',
          borderRadius: 8,
          border: 'none',
          background: '#1a56db',
          color: '#ffffff',
          fontFamily: 'Inter, sans-serif',
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: '0.01em',
          transition: 'opacity 0.15s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
      >
        + Add Venture
      </button>
    </div>
  );
}
