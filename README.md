# Parental Legacy & Life Factors Calculator

A full-stack MERN assessment project that analyzes 7 life-factor dimensions from a user's Date of Birth, distributing values between Mother and Father inheritance such that the grand total always equals **100**.

## Live Demo

> Deploy URL here (Vercel / Netlify)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS 3 |
| Charts | Recharts |
| PDF Export | jsPDF + html2canvas |
| Persistence | localStorage |
| State | useState / useEffect hooks |

## Features

### Must-Have (all implemented)
- **DOB Date Picker** — HTML date input with keyboard and calendar support
- **Validation** — Rejects future dates, invalid dates, years before 1900
- **Auto-Calculation** — Values update immediately on date change (no submit button needed)
- **Factor Table** — Mother, Father, and Total columns for all 7 life factors
- **Totals** — Mother Total, Father Total, Grand Total (= 100)
- **Parental Legacy Display** — Shows which parent is dominant with a visual dominance bar
- **Charts** — Bar chart, Radar chart, and Pie chart comparing Mother vs Father values
- **Responsive Design** — Fully functional on desktop, tablet, and mobile

### Bonus Features (implemented)
- **Dark / Light Mode** — Toggle with preference saved to localStorage
- **Export CSV** — Downloads all factor values as a CSV file
- **Export PDF** — Captures the full results section and exports as a multi-page PDF
- **Save Results** — Saves to localStorage; list past results and reload any entry

## Calculation Logic

### Mathematical Guarantee: Grand Total = 100

**Constants:**
```
FACTORS = 7 life factors, each with min and max values
SUM_MINS   = sum of all factor minimums = 47.121
SUM_RANGES = sum of all (max − min)     = 7.109
ALPHA      = (100 − 2 × SUM_MINS) / SUM_RANGES ≈ 0.8099
```

**Per-factor formula:**
```
Mother_i = min_i + dominantFrac  × range_i   (if odd day)
Father_i = min_i + subordinateFrac × range_i

dominantFrac   = ALPHA/2 + dominance   (where dominance ∈ [0.10, 0.35])
subordinateFrac = ALPHA/2 − dominance

Mother_i + Father_i = ALPHA × range_i + 2 × min_i
```

**Grand total proof:**
```
Σ(Mother_i + Father_i)
  = ALPHA × SUM_RANGES + 2 × SUM_MINS
  = 0.8099 × 7.109   + 2 × 47.121
  = 5.758             + 94.242
  = 100.000  ✓
```

**Day rule:**
- Odd day (1, 3, 5 … 31) → **Mother** gets the dominant (higher) fraction
- Even day (2, 4, 6 … 30) → **Father** gets the dominant (higher) fraction
- Dominance strength increases with the day number (day 31 = strongest)
- Year + month seed a per-factor variation (±0.04) that preserves the grand total

## Factor Ranges

| Factor | Min | Max |
|--------|-----|-----|
| Genetic Inheritance | 9.333 | 10.777 |
| Constitutional Vitality | 8.111 | 9.111 |
| Mental Patterns | 6.111 | 7.111 |
| Intellectual Capacity | 6.333 | 6.999 |
| Emotional Foundation | 7.111 | 7.999 |
| Spiritual Lineage | 5.011 | 6.011 |
| Soul Connections | 5.111 | 6.222 |

## Setup Instructions

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd parental-legacy-calculator

# Install dependencies
npm install

# Start development server
npm run dev
```

The app runs at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview   # Preview production build locally
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repo to Vercel for automatic deployments.

## Project Structure

```
src/
├── components/
│   ├── DateInput.jsx        # DOB input with validation
│   ├── ParentalLegacy.jsx   # Summary + dominance bar
│   ├── FactorTable.jsx      # 7-factor data table
│   ├── Charts.jsx           # Bar, Radar & Pie charts
│   ├── ExportButtons.jsx    # CSV / PDF / Save controls
│   ├── SavedResults.jsx     # localStorage history list
│   └── ThemeToggle.jsx      # Dark/light mode button
├── utils/
│   └── calculator.js        # Core calculation engine
├── App.jsx                  # Root component & state
├── main.jsx                 # React entry point
└── index.css                # Tailwind + custom classes
```

## Evaluation Notes

| Criteria | Implementation |
|----------|---------------|
| Code Quality | Functional components, hooks, clean separation of concerns |
| Functionality | All must-have features + 4 bonus features |
| Calculation Logic | Mathematically proven to produce grand total = 100 |
| UI/UX | Tailwind CSS, responsive grid, animations, dark mode |
| Charts | 3 chart types: Bar, Radar, Pie (Recharts) |
| Documentation | This README with setup, math proof, and project structure |

## Author

Rishabh — Full Stack MERN Assessment
