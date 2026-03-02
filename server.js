import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = 'users.json';

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const COLORS = [
  '#FF0000', // Red
  '#FFA500', // Orange
  '#FFFF00', // Yellow
  '#00FF00', // Green
  '#0000FF', // Blue
  '#8B4513', // Brown
  '#FFC0CB', // Pink
  '#800080', // Purple
  '#FFD700', // Gold
  '#FFFFFF', // White
  '#000000', // Black
  '#800020', // Burgundy
  '#F5F5DC', // Beige
  '#FFDAB9'  // Peach
];

async function loadUsers() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveUsers(users) {
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2));
}

app.get('/api/available-colors', async (req, res) => {
  const users = await loadUsers();
  const usedColors = users.map(u => u.color);
  const available = COLORS.filter(c => !usedColors.includes(c));
  res.json({ available: available.length, total: COLORS.length });
});

app.post('/api/spin', async (req, res) => {
  const { name } = req.body;
  
  if (!name || name.trim().length === 0) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const users = await loadUsers();
  
  const existing = users.find(u => u.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    return res.json({ color: existing.color, message: 'Welcome back!' });
  }

  const usedColors = users.map(u => u.color);
  const availableColors = COLORS.filter(c => !usedColors.includes(c));
  
  if (availableColors.length === 0) {
    return res.status(400).json({ error: 'All colors have been assigned!' });
  }

  const randomColor = availableColors[Math.floor(Math.random() * availableColors.length)];
  
  users.push({ name: name.trim(), color: randomColor, timestamp: new Date().toISOString() });
  await saveUsers(users);
  
  res.json({ color: randomColor, message: 'New color assigned!' });
});

app.get('/api/users', async (req, res) => {
  const users = await loadUsers();
  res.json(users);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
