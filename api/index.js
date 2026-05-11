const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const store = {
  nextId: 4,
  projects: [
    {
      id: 1,
      name: 'GlowUp',
      category: 'SaaS',
      description: 'AI-powered personal branding tool for founders and creators. Generates content, bios, and positioning.',
      status: 'active',
      health: 82,
      progress: 65,
      tech_stack: 'React,Node.js,OpenAI,Stripe',
      milestones: [
        { label: 'MVP launch', done: true },
        { label: 'Beta users onboarded', done: true },
        { label: 'Monetization live', done: false },
        { label: 'Reach 1k users', done: false },
      ],
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      name: 'ChatBot Studio',
      category: 'Dev Tool',
      description: 'Visual no-code builder for custom AI chatbots with pluggable LLM backends and live preview.',
      status: 'growth',
      health: 71,
      progress: 45,
      tech_stack: 'Vue,Python,FastAPI,LangChain',
      milestones: [
        { label: 'Core builder complete', done: true },
        { label: 'Slack & Discord integrations', done: false },
        { label: 'Public launch', done: false },
      ],
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      name: 'Portfolio Tracker',
      category: 'Finance',
      description: 'Personal investment dashboard to monitor ventures, asset performance, and milestone progress.',
      status: 'early',
      health: 55,
      progress: 20,
      tech_stack: 'React,Vite,SQLite,Express',
      milestones: [
        { label: 'Schema designed', done: true },
        { label: 'CRUD API', done: false },
        { label: 'Dashboard UI', done: false },
        { label: 'Analytics view', done: false },
      ],
      created_at: new Date().toISOString(),
    },
  ],
};

app.get('/api/projects', (_req, res) => {
  res.json([...store.projects].reverse());
});

app.post('/api/projects', (req, res) => {
  const proj = {
    id: store.nextId++,
    ...req.body,
    milestones: req.body.milestones || [],
    created_at: new Date().toISOString(),
  };
  store.projects.push(proj);
  res.status(201).json(proj);
});

app.put('/api/projects/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = store.projects.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  store.projects[idx] = { ...store.projects[idx], ...req.body, id, milestones: req.body.milestones || [] };
  res.json(store.projects[idx]);
});

app.delete('/api/projects/:id', (req, res) => {
  const id = Number(req.params.id);
  store.projects = store.projects.filter(p => p.id !== id);
  res.json({ ok: true });
});

module.exports = app;
