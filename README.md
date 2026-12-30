# SNV Bus · Ferčekovce (Lines 3 & 12)

A fast, mobile-first offline PWA for daily commuting in **Spišská Nová Ves** — **Bus 3 & 12** from **Ferčekovce, kostol** to any stop (including **Madaras**, **City · Obuv / Radnica**, and **Railway Station**), return trips from any stop to Ferčekovce, and local taxi numbers sorted cheapest to most expensive.

## Features
- **Fresh Official Timetables** — Eurobus MHD Spišská Nová Ves **Line 3** & **Line 12**, valid **13. 12. 2026 – 11. 12. 2027**.
- **Automatic Slovak & Košický kraj Calendar** — detects weekends, Slovak public holidays (including movable Easter & 2026/2027 rules), Košický kraj school holidays (2025/2026–2027/2028), and special Dec 24 / Dec 26 / Dec 31 exclusions.
- **Any-Stop Selector + Quick Chips** — 1-tap filters for **Madaras**, **City · Obuv**, and **Railway Station**, plus full stop dropdowns in both directions.
- **Local Taxis (1-Tap Call, Cheapest First)** — click-to-call numbers (`tel:+421...`) sorted by published SNV fares, plus 1-tap pickup address copy.
- **Senior-Friendly & Mobile PWA** — built for **Google Pixel 9a** and **iPhone** with Large (`A+`) default text + Extra Large (`A++`) toggle, safe-area insets, dark/light mode, `EN`/`SK` toggle, and offline Service Worker caching.

## Run Locally
```powershell
node serve.mjs
```
Open `http://localhost:8080/` (or `http://<your-pc-lan-ip>:8080/` on your phone and tap **Add to Home Screen**).

## Run Tests
```powershell
node --test tests/timetable.test.mjs
```

## Deploy to GitHub Pages (with Monthly Timetable Watcher)
1. Push this repository to GitHub (branch `main`).
2. In your GitHub repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. On every push to `main`, `.github/workflows/deploy.yml` runs the unit tests and deploys the static PWA over HTTPS.
4. On the **1st of every month** (or manually via **Actions → Monthly Eurobus Timetable Check → Run workflow**), `.github/workflows/check-timetables.yml` checks `eurobus.sk` for new Line 3 or Line 12 PDF URLs/SHA-256 hashes and automatically opens a GitHub Issue if anything changed.

## Disclaimer
This is an unofficial, non-commercial personal commuter tool. It is not affiliated with `eurobus, a.s.`, `imhd.sk`, or any listed taxi service. Timetables and published taxi fares are provided for convenience — always verify critical connections and fares directly with the carrier or dispatch.
