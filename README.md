# Umuganda Digital Activity & Environment Report Portal
**Kigali City Council — Environment & Sanitation Unit**

A web application that digitises Rwanda's monthly umuganda community work reporting, replacing paper-based cell-level registers with an online platform for Kigali's three districts.

---

## How to open in VS Code

1. Extract the zip folder
2. Open VS Code → **File → Open Folder** → select `umuganda-portal`
3. Install the **Live Server** extension (by Ritwick Dey) from Extensions panel
4. Right-click `index.html` → **Open with Live Server**
5. Opens at `http://127.0.0.1:5500`

> Pure HTML/CSS/JS — no build step or npm needed.

---

## Project structure

```
umuganda-portal/
├── index.html        → Home: hero, stats, social feeds, leaderboard preview
├── report.html       → Submit activity report (Bootstrap 5 + full validation)
├── suggest.html      → Citizen suggestions form + public suggestions list
├── records.html      → Searchable/filterable session records table
├── dashboard.html    → Analytics dashboard with Chart.js charts
├── about.html        → About the system + contact form
├── css/
│   └── style.css     → Custom stylesheet (earthy green + terracotta palette)
├── js/
│   └── app.js        → Shared data, navbar/footer templates, utilities
└── README.md
```

---

## Pages overview

| Page | File | Key features |
|------|------|-------------|
| Home | `index.html` | Hero with live stats, quick actions, simulated Twitter/Facebook feeds, sector leaderboard |
| Submit Report | `report.html` | 4-section Bootstrap form: session info, participation, activities, outcomes — full validation |
| Suggestions | `suggest.html` | Citizen suggestion form + live public list with voting and status filtering |
| Records | `records.html` | Searchable table filtered by district/month/status, detail modal, summary stats |
| Dashboard | `dashboard.html` | 8 KPI cards, combo chart, doughnut, bar charts, leaderboard — Chart.js 4 |
| About | `about.html` | System purpose, features, tech stack, validated contact form |

---

## Technologies

- **HTML5** — semantic, accessible structure
- **CSS3** — custom properties (CSS variables), animations, responsive layout
- **Bootstrap 5.3** — grid, forms, validation states
- **Vanilla JavaScript** — form validation, dynamic dropdowns, data filtering
- **Chart.js 4.4** — line/bar/doughnut charts
- **Google Fonts** — Sora (body) + Lora (display)
- **Social media** — simulated Twitter/X and Facebook feeds (@RwandaGov, @KigaliEnv, @REMARwanda, Kigali City Council)

---

## Key technical features

### Bootstrap form validation
- `was-validated` class triggers all visual feedback
- Per-field live `.is-valid` / `.is-invalid` on `blur`
- Custom activity checkbox validation (requires at least one)
- Scroll-to-first-error on failed submit

### Simulated data
- 8 session reports across Dec–Oct 2025
- 4 citizen suggestions with voting and status tracking
- 12 months of participation, waste, and tree data (2025)
- 3 Kigali districts with full sector lists

### Social media integration
Home page shows simulated posts from @RwandaGov, @KigaliEnv, @REMARwanda (Twitter/X) and Kigali City Council (Facebook). In production, replace with:
- **Twitter/X**: official embed widget code from publish.twitter.com
- **Facebook**: Page Plugin embed code from developers.facebook.com

### Scalability
District/sector data is in one JavaScript object:
```js
const DISTRICTS = {
  Gasabo:     ['Kimironko', 'Remera', ...],
  Kicukiro:   ['Gatenga', 'Niboye', ...],
  Nyarugenge: ['Nyamirambo', 'Gitega', ...],
};
```
Add any Rwandan district by adding a key. No other code changes needed.

---

## GitHub Pages deployment

```bash
git init
git add .
git commit -m "Initial commit: Umuganda Portal v1.0"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/umuganda-portal.git
git push -u origin main
```

Enable GitHub Pages: **Settings → Pages → Branch: main → / (root)**

Live demo: `https://YOUR_USERNAME.github.io/umuganda-portal/`

---

## System purpose (for report)

**Problem:** Rwanda's umuganda sessions are reported on paper by cell leaders, delivered physically to sector offices. This creates data delays, errors, and no real-time visibility for city management.

**Solution:** A digital portal where cell leaders submit monthly reports online, citizens contribute environment suggestions, and district officers monitor impact through a real-time dashboard.

**Alignment:** Supports Rwanda's Vision 2050 environment targets, Kigali's "Clean City" programme, and the Rwanda Environment Management Authority's (REMA) national tree planting and drainage maintenance goals.

---

*Built for the Web Application Development project — Kigali, Rwanda, 2025*
