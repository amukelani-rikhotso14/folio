const express = require('express');
const cors = require('cors');
const { createClient } = require('@libsql/client');

const app = express();
app.use(cors());
app.use(express.json());

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

let initialized = false;

async function ensureInit() {
  if (initialized) return;
  await db.execute(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT,
      description TEXT,
      status TEXT DEFAULT 'early',
      health INTEGER DEFAULT 50,
      progress INTEGER DEFAULT 0,
      tech_stack TEXT,
      milestones TEXT DEFAULT '[]',
      created_at TEXT
    )
  `);
  const { rows } = await db.execute('SELECT COUNT(*) as count FROM projects');
  if (Number(rows[0].count) === 0) {
    const now = new Date().toISOString();
    await db.batch([
      {
        sql: 'INSERT INTO projects (name, category, description, status, health, progress, tech_stack, milestones, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        args: ['GlowUp', 'SaaS', 'AI-powered personal branding tool for founders and creators. Generates content, bios, and positioning.', 'active', 82, 65, 'React,Node.js,OpenAI,Stripe', JSON.stringify([{label:'MVP launch',done:true},{label:'Beta users onboarded',done:true},{label:'Monetization live',done:false},{label:'Reach 1k users',done:false}]), now],
      },
      {
        sql: 'INSERT INTO projects (name, category, description, status, health, progress, tech_stack, milestones, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        args: ['ChatBot Studio', 'Dev Tool', 'Visual no-code builder for custom AI chatbots with pluggable LLM backends and live preview.', 'growth', 71, 45, 'Vue,Python,FastAPI,LangChain', JSON.stringify([{label:'Core builder complete',done:true},{label:'Slack & Discord integrations',done:false},{label:'Public launch',done:false}]), now],
      },
      {
        sql: 'INSERT INTO projects (name, category, description, status, health, progress, tech_stack, milestones, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        args: ['Portfolio Tracker', 'Finance', 'Personal investment dashboard to monitor ventures, asset performance, and milestone progress.', 'early', 55, 20, 'React,Vite,SQLite,Express', JSON.stringify([{label:'Schema designed',done:true},{label:'CRUD API',done:false},{label:'Dashboard UI',done:false},{label:'Analytics view',done:false}]), now],
      },
    ], 'write');
  }
  initialized = true;
}

function rowToProject(row) {
  return {
    ...row,
    id: Number(row.id),
    health: Number(row.health),
    progress: Number(row.progress),
    milestones: JSON.parse(row.milestones || '[]'),
  };
}

app.get('/api/projects', async (_req, res) => {
  try {
    await ensureInit();
    const { rows } = await db.execute('SELECT * FROM projects ORDER BY id DESC');
    res.json(rows.map(rowToProject));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/projects', async (req, res) => {
  try {
    await ensureInit();
    const { name, category, description, status, health, progress, tech_stack, milestones } = req.body;
    const created_at = new Date().toISOString();
    const result = await db.execute({
      sql: 'INSERT INTO projects (name, category, description, status, health, progress, tech_stack, milestones, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      args: [name, category, description, status, health, progress, tech_stack, JSON.stringify(milestones || []), created_at],
    });
    const { rows } = await db.execute({ sql: 'SELECT * FROM projects WHERE id = ?', args: [result.lastInsertRowid] });
    res.status(201).json(rowToProject(rows[0]));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/projects/:id', async (req, res) => {
  try {
    await ensureInit();
    const id = Number(req.params.id);
    const { name, category, description, status, health, progress, tech_stack, milestones } = req.body;
    await db.execute({
      sql: 'UPDATE projects SET name=?, category=?, description=?, status=?, health=?, progress=?, tech_stack=?, milestones=? WHERE id=?',
      args: [name, category, description, status, health, progress, tech_stack, JSON.stringify(milestones || []), id],
    });
    const { rows } = await db.execute({ sql: 'SELECT * FROM projects WHERE id = ?', args: [id] });
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rowToProject(rows[0]));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/projects/:id', async (req, res) => {
  try {
    await ensureInit();
    const id = Number(req.params.id);
    await db.execute({ sql: 'DELETE FROM projects WHERE id = ?', args: [id] });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

module.exports = app;
