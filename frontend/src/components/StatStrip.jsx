const METRICS = [
  { key: 'total',        label: 'Total Ventures',   unit: '' },
  { key: 'avgHealth',    label: 'Avg Health Score',  unit: '/100' },
  { key: 'activeBuilds', label: 'Active Builds',     unit: '' },
  { key: 'openTasks',    label: 'Open Tasks',        unit: '' },
];

export default function StatStrip({ stats }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16,
      margin: '40px 0 32px',
    }}>
      {METRICS.map(({ key, label, unit }) => (
        <StatCard key={key} label={label} value={stats[key]} unit={unit} />
      ))}
    </div>
  );
}

function StatCard({ label, value, unit }) {
  return (
    <div style={{
      background: '#dbeafe',
      borderRadius: 14,
      padding: '24px 28px 20px',
      border: '1px solid #bfdbfe',
    }}>
      <div style={{
        fontFamily: 'DM Mono, monospace',
        fontSize: 10,
        fontWeight: 500,
        color: '#475569',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: 14,
      }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
        <span style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 44,
          fontWeight: 800,
          color: '#1a56db',
          lineHeight: 1,
          letterSpacing: '-1px',
        }}>
          {value}
        </span>
        {unit && (
          <span style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: 13,
            color: '#94a3b8',
            marginBottom: 2,
          }}>
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}
