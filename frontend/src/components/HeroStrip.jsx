export default function HeroStrip({ stats }) {
  return (
    <div style={{ padding: '48px 0 8px' }}>
      <h1 style={{
        fontFamily: 'Inter, sans-serif',
        fontWeight: 800,
        fontSize: 42,
        color: '#0f172a',
        letterSpacing: '-1.5px',
        lineHeight: 1.1,
        marginBottom: 12,
      }}>
        Your ventures, tracked.
      </h1>
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: 16,
        color: '#475569',
        marginBottom: 28,
        lineHeight: 1.55,
        maxWidth: 480,
      }}>
        One place to manage every project, metric, and milestone.
      </p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Badge label={`${stats.activeBuilds} Active Project${stats.activeBuilds !== 1 ? 's' : ''}`} />
        <Badge label={`${stats.avgHealth} Avg Health Score`} />
      </div>
    </div>
  );
}

function Badge({ label }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '6px 14px',
      background: '#dbeafe',
      border: '1px solid #bfdbfe',
      borderRadius: 100,
      fontFamily: 'DM Mono, monospace',
      fontSize: 12,
      color: '#1a56db',
      fontWeight: 500,
      letterSpacing: '0.02em',
    }}>
      {label}
    </span>
  );
}
