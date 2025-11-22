# 🌿 Eco Building Insights Dashboard

An interactive dashboard for tracking the environmental performance of building projects. You can compare operational energy, embodied carbon and biodiversity across a whole portfolio, by sector, by certification or project by project.

> **Demo data:** every project in this repo is fictional. Names, locations, people and figures were generated for demonstration only.

---

## ✨ Features

### 📊 Sector Performance Analysis
- Compare any KPI across sectors and sub-sectors.
- Switch between **average** and **cumulative** values.
- Show results **per m² GIA** or as **totals**.
- Export the chart as **PNG** or the table as **CSV**.

### 🏅 Certification Analysis
- See how many projects target each rating: BREEAM, LEED, WELL, Fitwell, Passivhaus, EnerPHit, UKNZCBS and NABERS.

### 🔍 Project Comparison
- Pick a primary project and compare it with others.
- **Self Compare** tracks one project across its RIBA stages.
- See how a project changes over time.

### 🗂️ Project Portfolio
- Browse every project as a card with its sector, type, location and current RIBA stage.

### ➕ Add Project Data
- A step-by-step wizard covers the project overview, certifications and RIBA stage data.
- Export the full dataset to **Excel**.

### 🎛️ Filters
- Narrow the comparison by sector, project type, RIBA stage and project timeline.

---

## 📐 KPIs Tracked

| Category | KPI |
| --- | --- |
| Operational energy | Total (regulated + unregulated), Part L, gas, space heating demand |
| Renewables | Renewable energy generation |
| Embodied carbon | Upfront carbon (A1–A5), embodied carbon (A–C), biogenic carbon |
| Biodiversity | Biodiversity net gain, urban greening factor |

---

## 🚀 Getting Started

You'll need [Node.js](https://nodejs.org/) 18 or later.

```bash
# install dependencies
npm install

# start the dev server at http://localhost:8080
npm run dev
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with ESLint |

---

## 🗃️ Data

Project data lives in [`src/data/projects.json`](src/data/projects.json). Each project has:

- **Overview:** name, location, sector, sub-sector, project type, GIA, construction start and completion years.
- **Certifications:** targets for each rating scheme.
- **RIBA stages:** energy, carbon and biodiversity figures for each stage (1–7).

To use your own data, replace this file with records in the same shape.

---

## 🧱 Project Structure

```
src/
├── components/
│   ├── L10–L20   # left panel: add data, filters
│   ├── R10–R40   # main panels: sector, certification, comparison, portfolio
│   ├── AddSub/   # add-project wizard steps
│   ├── ChartSub/ # comparison chart views
│   ├── SectorSub/# sector chart, table and exports
│   ├── Key/      # KPI, sector, stage and colour definitions
│   ├── Util/     # chart, CSV, PNG and Excel helpers
│   └── ui/       # shared UI components
├── data/         # project data
└── pages/        # app pages
```

---

## 🛠️ Built With

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- [Recharts](https://recharts.org/) for charts
- [SheetJS](https://sheetjs.com/) for Excel export
