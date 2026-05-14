require('dotenv').config();

const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

const DESK365_BASE = 'https://aqore.desk365.io/apis/v3';
const API_TOKEN    = process.env.API_TOKEN;

if (!API_TOKEN) {
  console.error('ERROR: API_TOKEN is not set. Add it to your .env file.');
  process.exit(1);
}

// ── Static files (dashboard.html, teams.js) ────────────────────────────────
app.get('/', (_req, res) => res.sendFile(path.join(__dirname, 'dashboard.html')));
app.use(express.static(__dirname));

// ── Proxy: /api/time_entries → Desk365 (token stays on server) ─────────────
app.get('/api/time_entries', async (req, res) => {
  try {
    const params = new URLSearchParams(req.query).toString();
    const url    = `${DESK365_BASE}/time_entries?${params}`;

    const upstream = await fetch(url, {
      headers: {
        accept:        'application/json',
        Authorization: API_TOKEN,
      },
    });

    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Proxy error: ' + err.message });
  }
});

// ── Start ──────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✓ Dashboard running → http://localhost:${PORT}`);
});
