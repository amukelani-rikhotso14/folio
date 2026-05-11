import { useState, useEffect, useRef } from 'react';

const EMPTY = {
  name: '',
  category: '',
  description: '',
  status: 'early',
  health: 50,
  progress: 0,
  tech_stack: '',
  milestones: [],
};

const INPUT = {
  width: '100%',
  padding: '10px 14px',
  background: '#f0f4ff',
  border: '1px solid #bfdbfe',
  borderRadius: 8,
  color: '#0f172a',
  fontFamily: 'DM Mono, monospace',
  fontSize: 13,
  outline: 'none',
};

const LABEL = {
  fontFamily: 'DM Mono, monospace',
  fontSize: 10,
  color: '#94a3b8',
  textTransform: 'uppercase',
  letterSpacing: '0.09em',
  marginBottom: 7,
  display: 'block',
};

export default function ProjectModal({ modal, onClose, onSave }) {
  const [form, setForm]          = useState(EMPTY);
  const [newMilestone, setNewMs] = useState('');
  const [saving, setSaving]      = useState(false);
  const [error, setError]        = useState('');
  const msInputRef               = useRef(null);

  useEffect(() => {
    if (modal.mode === 'edit' && modal.project) {
      setForm({
        ...EMPTY,
        ...modal.project,
        tech_stack: modal.project.tech_stack || '',
        milestones: modal.project.milestones || [],
      });
    } else {
      setForm(EMPTY);
    }
    setNewMs('');
    setError('');
  }, [modal]);

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const addMilestone = () => {
    const label = newMilestone.trim();
    if (!label) return;
    set('milestones', [...form.milestones, { label, done: false }]);
    setNewMs('');
    msInputRef.current?.focus();
  };

  const removeMilestone = (i) =>
    set('milestones', form.milestones.filter((_, idx) => idx !== i));

  const toggleMilestone = (i) =>
    set('milestones', form.milestones.map((m, idx) => idx === i ? { ...m, done: !m.done } : m));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || saving) return;
    setSaving(true);
    setError('');
    try {
      await onSave(form);
    } catch {
      setError('Failed to save. Please try again.');
      setSaving(false);
    }
  };

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(15,23,42,0.4)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, padding: '24px 16px',
      }}
    >
      <div style={{
        background: '#ffffff',
        border: '1px solid #bfdbfe',
        borderRadius: 20,
        width: '100%',
        maxWidth: 560,
        maxHeight: '92vh',
        overflowY: 'auto',
        padding: '36px 36px 32px',
        boxShadow: '0 20px 60px rgba(26,86,219,0.12)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
          <h2 style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: 20,
            color: '#0f172a',
            letterSpacing: '-0.3px',
          }}>
            {modal.mode === 'add' ? 'New Venture' : 'Edit Venture'}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: 'none',
              color: '#94a3b8',
              fontSize: 22, cursor: 'pointer',
              lineHeight: 1, padding: '2px 6px',
              borderRadius: 6,
              transition: 'color 0.15s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#475569'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; }}
          >
            ×
          </button>
        </div>

        {error && (
          <div style={{
            marginBottom: 16,
            padding: '10px 14px',
            background: 'rgba(239,68,68,0.06)',
            border: '1px solid rgba(239,68,68,0.25)',
            borderRadius: 8,
            fontFamily: 'DM Mono, monospace',
            fontSize: 12,
            color: '#ef4444',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Name + Category */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <label style={LABEL}>Name *</label>
              <input
                style={INPUT}
                value={form.name}
                onChange={e => set('name', e.target.value)}
                placeholder="GlowUp"
                required
                autoFocus
              />
            </div>
            <div>
              <label style={LABEL}>Category</label>
              <input
                style={INPUT}
                value={form.category}
                onChange={e => set('category', e.target.value)}
                placeholder="SaaS"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label style={LABEL}>Description</label>
            <textarea
              style={{ ...INPUT, minHeight: 80, resize: 'vertical', lineHeight: 1.6 }}
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="What does this venture do?"
            />
          </div>

          {/* Status */}
          <div>
            <label style={LABEL}>Status</label>
            <select
              style={{ ...INPUT, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none' }}
              value={form.status}
              onChange={e => set('status', e.target.value)}
            >
              <option value="early">Early Stage</option>
              <option value="active">Active</option>
              <option value="growth">Growth</option>
            </select>
          </div>

          {/* Health + Progress sliders */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <SliderField label="Health Score" value={form.health} onChange={v => set('health', v)} unit="/100" />
            <SliderField label="Progress"     value={form.progress} onChange={v => set('progress', v)} unit="%" />
          </div>

          {/* Tech stack */}
          <div>
            <label style={LABEL}>Tech Stack (comma-separated)</label>
            <input
              style={INPUT}
              value={form.tech_stack}
              onChange={e => set('tech_stack', e.target.value)}
              placeholder="React, Node.js, PostgreSQL"
            />
          </div>

          {/* Milestones */}
          <div>
            <label style={LABEL}>Milestones</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {form.milestones.map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button
                    type="button"
                    onClick={() => toggleMilestone(i)}
                    style={{
                      width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                      background: m.done ? '#1a56db' : 'transparent',
                      border: m.done ? 'none' : '1.5px solid #bfdbfe',
                      cursor: 'pointer', padding: 0,
                      transition: 'all 0.15s ease',
                    }}
                  />
                  <span style={{
                    fontFamily: 'DM Mono, monospace',
                    fontSize: 12,
                    color: m.done ? '#94a3b8' : '#475569',
                    flex: 1,
                    textDecoration: m.done ? 'line-through' : 'none',
                  }}>
                    {m.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeMilestone(i)}
                    style={{
                      background: 'none', border: 'none',
                      color: '#94a3b8',
                      cursor: 'pointer', fontSize: 18, lineHeight: 1,
                      padding: '0 4px',
                      transition: 'color 0.15s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#ef4444'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; }}
                  >
                    ×
                  </button>
                </div>
              ))}

              {/* Add milestone input */}
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <input
                  ref={msInputRef}
                  style={{ ...INPUT, flex: 1 }}
                  value={newMilestone}
                  onChange={e => setNewMs(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') { e.preventDefault(); addMilestone(); }
                  }}
                  placeholder="Add milestone..."
                />
                <button
                  type="button"
                  onClick={addMilestone}
                  style={{
                    padding: '10px 16px',
                    background: '#dbeafe',
                    border: '1px solid #bfdbfe',
                    color: '#1a56db',
                    borderRadius: 8,
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  + Add
                </button>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1, padding: '13px',
                background: 'transparent',
                border: '1px solid #bfdbfe',
                color: '#94a3b8',
                borderRadius: 10,
                fontFamily: 'Inter, sans-serif',
                fontSize: 14, fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              style={{
                flex: 2, padding: '13px',
                background: saving ? 'rgba(26,86,219,0.5)' : '#1a56db',
                border: 'none',
                color: '#ffffff',
                borderRadius: 10,
                fontFamily: 'Inter, sans-serif',
                fontSize: 14, fontWeight: 700,
                cursor: saving ? 'not-allowed' : 'pointer',
                transition: 'background 0.15s ease',
              }}
            >
              {saving ? 'Saving…' : modal.mode === 'add' ? 'Add Venture' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function SliderField({ label, value, onChange, unit }) {
  return (
    <div>
      <label style={{ ...LABEL, display: 'flex', justifyContent: 'space-between' }}>
        <span>{label}</span>
        <span style={{ color: '#475569', fontFamily: 'DM Mono, monospace' }}>
          {value}{unit}
        </span>
      </label>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: '100%', marginTop: 8 }}
      />
    </div>
  );
}
