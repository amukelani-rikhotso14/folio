# folio.

Portfolio & Investment Dashboard — track your ventures, milestones, and health scores.

## Stack

- **Frontend** — React 18 + Vite (port 5173)
- **Backend** — Node.js / Express (port 3001)
- **Database** — SQLite via `better-sqlite3` (`backend/portfolio.db`, auto-created)

## Quick start

```bash
# 1. Install everything
npm run install:all

# 2. Run both servers together
npm run dev
```

Then open **http://localhost:5173**

The DB seeds 3 demo ventures (GlowUp, ChatBot Studio, Portfolio Tracker) on first run.

## Manual start (two terminals)

```bash
# Terminal 1 — API
cd backend && npm run dev

# Terminal 2 — UI
cd frontend && npm run dev
```

## Project structure

```
project/
├── backend/
│   ├── index.js        ← Express API + SQLite
│   └── portfolio.db    ← auto-created on first run
└── frontend/
    └── src/
        ├── App.jsx
        └── components/
            ├── Header.jsx
            ├── StatStrip.jsx
            ├── FilterBar.jsx
            ├── ProjectCard.jsx
            └── ProjectModal.jsx
```
