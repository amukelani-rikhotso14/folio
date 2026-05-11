import { useState, useEffect, useMemo, useCallback } from 'react';
import Header from './components/Header.jsx';
import HeroStrip from './components/HeroStrip.jsx';
import StatStrip from './components/StatStrip.jsx';
import FilterBar from './components/FilterBar.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ProjectModal from './components/ProjectModal.jsx';

export default function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('all');
  const [modal, setModal]       = useState(null);
  const [toast, setToast]       = useState(null);

  useEffect(() => {
    fetch('/api/projects')
      .then(r => r.json())
      .then(data => { setProjects(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const filtered = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter(p => p.status === filter);
  }, [projects, filter]);

  const stats = useMemo(() => ({
    total:        projects.length,
    avgHealth:    projects.length
      ? Math.round(projects.reduce((s, p) => s + p.health, 0) / projects.length)
      : 0,
    activeBuilds: projects.filter(p => p.status === 'active').length,
    openTasks:    projects.reduce(
      (s, p) => s + (p.milestones || []).filter(m => !m.done).length, 0
    ),
  }), [projects]);

  const handleSave = useCallback(async (data) => {
    if (modal.mode === 'add') {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create venture');
      const proj = await res.json();
      setProjects(prev => [proj, ...prev]);
    } else {
      const res = await fetch(`/api/projects/${modal.project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to update venture');
      const proj = await res.json();
      setProjects(prev => prev.map(p => p.id === proj.id ? proj : p));
    }
    setModal(null);
    setToast({ message: modal.mode === 'add' ? 'Venture added!' : 'Changes saved!', type: 'success' });
  }, [modal]);

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this venture from your portfolio?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4ff' }}>
      <Header />

      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px 80px' }}>
        <HeroStrip stats={stats} />
        <StatStrip stats={stats} />
        <FilterBar filter={filter} setFilter={setFilter} onAdd={() => setModal({ mode: 'add' })} />

        {loading ? (
          <div style={{
            textAlign: 'center',
            padding: '80px 0',
            fontFamily: 'DM Mono, monospace',
            fontSize: 13,
            color: '#94a3b8',
            letterSpacing: '0.04em',
          }}>
            Loading portfolio…
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(370px, 1fr))',
            gap: 20,
            marginTop: 24,
          }}>
            {filtered.map(p => (
              <ProjectCard
                key={p.id}
                project={p}
                onEdit={() => setModal({ mode: 'edit', project: p })}
                onDelete={() => handleDelete(p.id)}
              />
            ))}
            {!loading && filtered.length === 0 && (
              <div style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                padding: '80px 0',
                fontFamily: 'DM Mono, monospace',
                fontSize: 13,
                color: '#94a3b8',
                letterSpacing: '0.04em',
              }}>
                No ventures in this stage.
              </div>
            )}
          </div>
        )}
      </main>

      {modal && (
        <ProjectModal
          modal={modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}

      {toast && (
        <div style={{
          position: 'fixed',
          bottom: 28,
          right: 28,
          padding: '12px 20px',
          background: '#ffffff',
          border: '1px solid #bfdbfe',
          borderRadius: 10,
          boxShadow: '0 8px 24px rgba(26,86,219,0.12)',
          fontFamily: 'Inter, sans-serif',
          fontSize: 14,
          fontWeight: 600,
          color: '#1a56db',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          zIndex: 2000,
          animation: 'slideUp 0.2s ease',
        }}>
          <span style={{ fontSize: 16 }}>✓</span>
          {toast.message}
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
