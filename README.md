# Spin the Wheel - Color Assignment App

A simple web app where users enter their name, spin a wheel, and get assigned a unique color. No two users can have the same color.

## Features
- 🎡 Interactive spinning wheel animation
- 🎨 15 unique colors available
- 👥 Tracks all users and their assigned colors
- 🔒 Prevents duplicate color assignments
- 📱 Mobile-friendly responsive design
- 🌐 Shareable link for multiple users

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally
```bash
npm start
```

Visit `http://localhost:3000` in your browser.

## Deployment Options

### Option 1: Railway (Recommended - Easiest)
1. Create account at [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub repo
4. Railway auto-detects Node.js and deploys
5. Get your public URL to share!

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Get your public URL

### Option 3: Render
1. Create account at [render.com](https://render.com)
2. New Web Service → Connect repo
3. Build command: `npm install`
4. Start command: `npm start`
5. Deploy and get URL

## How It Works
1. User enters their name
2. Clicks "Spin the Wheel"
3. Wheel spins and assigns a random available color
4. Color is saved to prevent duplicates
5. User sees their assigned color
6. All assigned colors are displayed at the bottom

## Tech Stack
- Frontend: HTML, CSS, JavaScript (vanilla)
- Backend: Node.js + Express
- Storage: JSON file (simple persistence)

## API Endpoints
- `GET /api/available-colors` - Check available colors
- `POST /api/spin` - Spin wheel and get color
- `GET /api/users` - Get all users and colors

## Customization
- Edit `COLORS` array in `server.js` to change available colors
- Modify `public/style.css` for different styling
- Adjust wheel animation in `public/script.js`
