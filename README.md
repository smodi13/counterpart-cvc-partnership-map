# Counterpart CVC Partnership Map

A work sample by Sahil Modi for the Counterpart Ventures Analyst/Associate application.

## What it shows

This project maps selected Counterpart portfolio companies to corporate venture capital targets, internal business units, partnership value drivers, and follow-on capital potential.

The purpose is to show how an analyst could help Counterpart turn its CVC network into measurable portfolio support.

## Files

- `index.html` - static dashboard
- `data.js` - company, CVC, and score data
- `app.js` - filtering and rendering logic
- `styles.css` - site styling
- `Counterpart_CVC_Partnership_Map.xlsx` - spreadsheet version of the map
- `Counterpart_CVC_Partnership_Memo.pdf` - one-page memo

## Local setup

```bash
npm install
npm run dev
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel
```

When Vercel asks for settings, use the defaults. For a production deployment, run:

```bash
vercel --prod
```

## GitHub push

```bash
git init
git add .
git commit -m "Add Counterpart CVC partnership map"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/counterpart-cvc-partnership-map.git
git push -u origin main
```

## Disclaimer

This is an independent work sample built from public information. CVC targets are analytical recommendations and are not presented as confirmed Counterpart relationships or Counter Club members.
