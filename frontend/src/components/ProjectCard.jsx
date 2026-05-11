import { useState } from 'react';

const STATUS = {
  active: { label: 'Active',       bg: 'rgba(26,86,219,0.08)',   color: '#1a56db', border: 'rgba(26,86,219,0.25)' },
  growth: { label: 'Growth',       bg: 'rgba(79,70,229,0.08)',   color: '#4f46e5', border: 'rgba(79,70,229,0.25)' },
  early:  { label: 'Early Stage',  bg: 'rgba(14,165,233,0.08)',  color: '#0ea5e9', border: 'rgba(14,165,233,0.25)' },
};

const ICONS = {
  SaaS:     '◈',
  'Dev Tool': '⌗',
  Finance:  '◎',
  Mobile:   '◻',
  API:      '⊞',
  default:  '◆',
};

function healthColor(h) {
  if (h >= 70) return '#10b981';
  if (h >= 40) return '#f59e0b';
  return '#ef4444';
}

export default function ProjectCard({ project, onEdit, onDelete }) {
  const [hovered, setHovered] = useState(false);

  const status  = STATUS[project.status] || STATUS.early;
  const tech    = project.tech_stack
    ? project.tech_stack.split(',').map(s => s.trim()).filter(Boolean)
    : [];
  const milestones = project.milestones || [];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#ffffff',
        border: `1px solid ${hovered ? '#1a56db' : '#bfdbfe'}`,
        borderRadius: 16,
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'transform 0.18s ease, border-color 0.18s ease',
        boxShadow: hovered ? '0 4px 20px rgba(26,86,219,0.08)' : '0 1px 4px rgba(15,23,42,0.04)',
      }}
    >
      {/* Card header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', minWidth: 0 }}>
          <div style={{
            width: 44, height: 44, flexShrink: 0,
            background: '#dbeafe',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#1a56db',
            fontSize: 18,
          }}>
            {ICONS[project.category] || ICONS.default}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{
              fontWeight: 700,
              fontSize: 16,
              color: '#0f172a',
              lineHeight: 1.25,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {project.name}
            </div>
            {project.category && (
              <div style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: 10,
                color: '#94a3b8',
                marginTop: 4,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                {project.category}
              </div>
            )}
          </div>
        </div>

        <div style={{
          flexShrink: 0,
          padding: '4px 11px',
          borderRadius: 100,
          background: status.bg,
          border: `1px solid ${status.border}`,
          color: status.color,
          fontFamily: 'DM Mono, monospace',
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: '0.05em',
          whiteSpace: 'nowrap',
        }}>
          {status.label}
        </div>
      </div>

      {/* Description */}
      {project.description && (
        <p style={{
          fontSize: 13.5,
          color: '#475569',
          lineHeight: 1.65,
          margin: 0,
        }}>
          {project.description}
        </p>
      )}

      {/* Health + Progress */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10 }}>
          <div>
            <div style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: 10,
              color: '#94a3b8',
              textTransform: 'uppercase',
              letterSpacing: '0.09em',
              marginBottom: 3,
            }}>
              Health
            </div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 34,
              fontWeight: 800,
              color: healthColor(project.health),
              lineHeight: 1,
              letterSpacing: '-0.5px',
            }}>
              {project.health}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: 10,
              color: '#94a3b8',
              textTransform: 'uppercase',
              letterSpacing: '0.09em',
              marginBottom: 3,
            }}>
              Progress
            </div>
            <div style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: 15,
              color: '#475569',
            }}>
              {project.progress}%
            </div>
          </div>
        </div>
        <div style={{
          height: 3,
          background: '#e8effe',
          borderRadius: 2,
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${project.progress}%`,
            background: '#1a56db',
            borderRadius: 2,
          }} />
        </div>
      </div>

      {/* Milestones */}
      {milestones.length > 0 && (
        <div>
          <div style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: 10,
            color: '#94a3b8',
            textTransform: 'uppercase',
            letterSpacing: '0.09em',
            marginBottom: 10,
          }}>
            Milestones
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {milestones.map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
                  background: m.done ? '#1a56db' : 'transparent',
                  border: m.done ? 'none' : '1.5px solid #bfdbfe',
                }} />
                <span style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: 12,
                  color: m.done ? '#94a3b8' : '#475569',
                  textDecoration: m.done ? 'line-through' : 'none',
                }}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 16,
        borderTop: '1px solid #e8effe',
        marginTop: 'auto',
        gap: 12,
      }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1, minWidth: 0 }}>
          {tech.map(t => (
            <span key={t} style={{
              padding: '3px 9px',
              background: '#f0f4ff',
              border: '1px solid #bfdbfe',
              borderRadius: 4,
              fontFamily: 'DM Mono, monospace',
              fontSize: 10,
              color: '#475569',
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
            }}>
              {t}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <ActionBtn onClick={onEdit} hoverColor="#1a56db">Edit</ActionBtn>
          <ActionBtn onClick={onDelete} hoverColor="#ef4444">Delete</ActionBtn>
        </div>
      </div>
    </div>
  );
}

function ActionBtn({ onClick, hoverColor, children }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: '6px 13px',
        borderRadius: 6,
        border: `1px solid ${hov ? hoverColor : '#bfdbfe'}`,
        background: 'transparent',
        color: hov ? hoverColor : '#94a3b8',
        fontFamily: 'Inter, sans-serif',
        fontSize: 12,
        fontWeight: 500,
        transition: 'all 0.15s ease',
      }}
    >
      {children}
    </button>
  );
}
