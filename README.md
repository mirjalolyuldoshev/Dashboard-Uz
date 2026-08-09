# Uzbekistan Population Dynamics

Frontend Developer Test Task.

## Stack
Next.js, React, TypeScript, Tailwind CSS, Recharts, Fetch API, jsPDF, html2canvas.

## Features
- 1991–2026 population chart
- Statistics cards
- 1991–2026 / 2000–2026 / 2010–2026 / Custom filters
- Responsive dashboard
- Loading / Error / Empty states
- A4 PDF export: `uzbekistan-population-1991-2026.pdf`
- Mock API: `GET /api/population`

## Run
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Mock API
`GET /api/population` reads `data/population.json`. The dataset is explicitly marked as mock/approximate for the test task.

## GitHub
```bash
git init
git add .
git commit -m "feat: build population analytics dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/uzbekistan-population-dashboard.git
git push -u origin main
```
