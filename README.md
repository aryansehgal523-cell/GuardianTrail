# Guardian Trail — Smart Tourist Safety Platform

A polished, responsive demo web app for SIH-style problem statement 25002: Digital ID, Tourist App with geofencing, and an Authority Dashboard. Includes animations, hover effects, multi-language UI, and simulated AI features.

## Features
- Digital ID generator with QR (toy DID + ZK-style age proof demo)
- Tourist App: map, geo-fenced alerts, SOS, community pins, safety score
- Authority Dashboard: heatmap, alerts list, patrol route suggestion, E-FIR mock
- Multi-language (10 Indian languages + English)
- Attractive, professional UI with subtle animations and glassmorphism

## Quick Start (Windows PowerShell)

Option A: Use `npx serve` (needs Node.js)
```powershell
cd .\guardian-trail
npx serve -p 5173
```

Option B: Python simple server
```powershell
cd .\guardian-trail
python -m http.server 5173
```
Then open http://localhost:5173 in a browser.

### VS Code Tasks
- Run Task: "Serve (Node)" or "Serve (Python)" from Terminal → Run Task.
- Recommended extensions auto-suggested via `.vscode/extensions.json`.

## Pages
- `index.html` — Landing with hero, features, animations
- `id.html` — Digital ID generator with QR + ZK-style proof button
- `app.html` — Tourist map app with heat, clusters, SOS, geofencing
- `dashboard.html` — Authority dashboard with map and charts

## Notes
- Mapping via Leaflet, heatmap and clustering via plugins; CDN hosted
- QR via `qrcodejs` CDN
- This is a client-side demo; no real blockchain or AI model calls
- Replace toy hash with real crypto and integrate DID/ZKP as needed

## Custom Concept Image
- Place your concept image at one of these paths:
	- `assets/img/guardian-trail-concept.jpg`
	- `assets/img/guardian-trail-concept.png`
	- `assets/img/guardian-trail-concept.webp`
- The landing page will auto-detect and display it in the features split section.

## Suggested Enhancements
- Real backend (Node/Go/Python) for auth, alerts, and persistence
- DID with verifiable credentials (DID:ion/peer) + ZKPs
- ML anomaly detection service and WebSocket live updates
- PWA install + push notifications
