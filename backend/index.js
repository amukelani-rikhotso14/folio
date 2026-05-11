const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const DB_FILE = path.join(__dirname, 'portfolio.json');

app.use(cors());
app.use(express.json());

function readDB() {
  if (!fs.existsSync(DB_FILE)) return { projects: [], nextId: 1 };
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function seedIfEmpty() {
  const data = readDB();
  if (data.projects.length > 0) return;
  data.projects = [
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
  ];
  data.nextId = 4;
  writeDB(data);
}

seedIfEmpty();

app.get('/api/projects', (_req, res) => {
  const { projects } = readDB();
  res.json([...projects].reverse());
});

app.post('/api/projects', (req, res) => {
  const data = readDB();
  const proj = {
    id: data.nextId++,
    ...req.body,
    milestones: req.body.milestones || [],
    created_at: new Date().toISOString(),
  };
  data.projects.push(proj);
  writeDB(data);
  res.status(201).json(proj);
});

app.put('/api/projects/:id', (req, res) => {
  const id = Number(req.params.id);
  const data = readDB();
  const idx = data.projects.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  data.projects[idx] = { ...data.projects[idx], ...req.body, id, milestones: req.body.milestones || [] };
  writeDB(data);
  res.json(data.projects[idx]);
});

app.delete('/api/projects/:id', (req, res) => {
  const id = Number(req.params.id);
  const data = readDB();
  data.projects = data.projects.filter(p => p.id !== id);
  writeDB(data);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`folio API → http://localhost:${PORT}`));
