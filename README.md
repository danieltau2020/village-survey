# 🏘️ Village Socioeconomic Assessment Survey

A single-page React web app for field data collection of the **Village Socioeconomic Assessment Survey** (CMCA Trust).

## ✨ Features

- All 8 sections of the original paper survey
- Auto-save to browser localStorage (no data loss on refresh)
- JSON export for analysis
- Print-friendly layout
- Mobile-responsive (works on tablets/phones in the field)
- Progress indicator

## 🚀 Local Development

```bash
npm install
npm run dev
```

## 🌐 Deploy to Netlify

1. Push this repo to GitHub.
2. In Netlify → **Add new site → Import from Git** → select this repo.
3. Build settings are auto-detected from `netlify.toml`.
4. Click **Deploy**.

## 📦 Build

```bash
npm run build
```

Output goes to `dist/`.
