# Bharat Meridian — India's Global Progress Dashboard

A production-grade web application consolidating global indices from the UN, World Bank, IMF, WHO, WEF, Transparency International, Reporters Without Borders, Oxford Insights, and other leading organizations into a single destination for exploring how India ranks against the world.

Built for the **Development Challenge 2026**.

---

## Features

- **Global Dashboard** — Category-organized overview with India's rank, trend arrows, and sparklines for every indicator
- **Country Comparison** — Compare India with up to 3 other countries using shared-axis bar and radar charts
- **Interactive World Map** — D3-powered choropleth map with click-to-compare and the Meridian Line motif
- **Historical Trend Analysis** — Per-indicator time series with Recharts
- **Search & Filter** — Full-text search across all indicators with debounced client-side filtering
- **Ranking Explorer** — Sortable table view with source attribution and confidence indicators on every row
- **AI-Powered Insights** — Chatbot ("Ask Meridian"), indicator explainers, and AI-generated report cards via Anthropic Claude
- **Export** — Download the full dataset as CSV
- **Data Quality Indicators** — Every metric tagged with confidence level (official / estimated / interpolated)

## Data Coverage

60+ indicators across 10 categories:

| Category | Example Indicators |
|---|---|
| Economy | GDP Rank, GDP per Capita, GCI, Economic Freedom |
| Society | HDI, Happiness Report, Social Progress, MPI |
| Governance | CPI, Democracy Index, Press Freedom, Rule of Law |
| Technology & Innovation | GII, AI Readiness, Cybersecurity, R&D Expenditure |
| Education | Education Index, Literacy Rate, QS Rankings |
| Healthcare | UHC Index, Life Expectancy, Infant Mortality |
| Environment | EPI, CCPI, SDG Score, CO2 per Capita |
| Safety | Global Peace Index, Crime Index, Terrorism Index |
| Equality | Gender Gap, Gini Coefficient, FLFP |
| Digital Government | EGDI, E-Participation, GovTech Maturity |

All data sourced from official published reports with citations and "last updated" dates.

## Tech Stack

- **Framework:** Next.js 15 (App Router), TypeScript strict mode
- **Styling:** Tailwind CSS v4 + shadcn/ui (Meridian design system)
- **Charts:** Recharts + D3 for world map
- **Map:** D3 with TopoJSON world atlas
- **Database:** SQLite via Prisma (local dev) / PostgreSQL (production)
- **AI:** Anthropic Claude API (server-side)
- **Animation:** Framer Motion
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Setup

```bash
# Clone the repository
git clone https://github.com/your-username/bharat-meridian.git
cd bharat-meridian

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Initialize the database and seed data
npx prisma db push
npx prisma db seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | SQLite connection string (`file:./dev.db`) or PostgreSQL URL |
| `ANTHROPIC_API_KEY` | Optional | API key for AI features (chatbot, insights, report card) |

### Database Commands

```bash
npx prisma db push      # Apply schema to database
npx prisma db seed      # Seed with curated indicator data
npx prisma generate     # Regenerate Prisma client
npx prisma studio       # Open database browser
```

## Project Structure

```
bharat-meridian/
├── prisma/
│   ├── schema.prisma        # Database schema
│   ├── seed.ts              # Seed script with curated data
│   └── dev.db               # SQLite database (local)
├── src/
│   ├── app/
│   │   ├── page.tsx          # Homepage
│   │   ├── layout.tsx        # Root layout (Header, Footer, Chatbot)
│   │   ├── dashboard/        # Global dashboard
│   │   ├── compare/          # Country comparison
│   │   ├── map/              # Interactive world map
│   │   ├── explorer/         # Ranking explorer table
│   │   ├── search/           # Search page
│   │   ├── indicators/[slug]/# Indicator detail
│   │   └── api/              # API routes
│   │       ├── indicators/   # Indicator data endpoints
│   │       ├── compare/      # Comparison data
│   │       ├── search/       # Full-text search
│   │       ├── ai/           # AI insight generation
│   │       │   └── chat/     # AI chatbot
│   │       └── export/       # CSV export
│   ├── components/
│   │   ├── ui/               # shadcn/ui primitives
│   │   ├── layout/           # Header, Footer
│   │   ├── dashboard/        # RankCard, CategoryCard, HeroStats
│   │   ├── map/              # WorldMap (D3)
│   │   ├── ai/               # Chatbot, InsightPanel, ReportCard
│   │   └── shared/           # SourceBadge, ConfidenceIndicator
│   └── lib/
│       ├── db.ts             # Prisma client singleton
│       ├── utils.ts          # cn() utility
│       └── data/
│           └── seed-data.ts  # Curated indicator dataset
└── public/
```

## Design System — "Meridian"

The visual identity is built around the concept of meridian lines connecting nations:

- **Palette:** Near-black navy (`#0B1120`) background, saffron (`#E8973B`) accent, emerald (`#2FA88A`) positive states, paper (`#F5F1E8`) text
- **Typography:** Fraunces (serif) for headlines and authority, Inter for UI, JetBrains Mono for data
- **Signature Element:** The Meridian Line — a gradient line (saffron → emerald) connecting compared countries on the map
- **Motion:** Framer Motion for scroll reveals, panel transitions, and map hover states; respects `prefers-reduced-motion`

## Data Provenance

All indicators are curated from published reports of international organizations:

- **World Bank** — Open Data API for economic, social, and development indicators
- **UNDP** — Human Development Reports for HDI, education, and inequality indices
- **IMF** — World Economic Outlook for GDP, inflation, and growth data
- **WHO** — Health metrics including UHC, mortality, and life expectancy
- **WEF** — Global Competitiveness and Gender Gap indices
- **Transparency International** — Corruption Perceptions Index
- **RSF** — Press Freedom Index
- **OECD** — Various governance and economic indicators
- **Oxford Insights** — Government AI Readiness Index
- **WIPO** — Global Innovation Index

Each indicator record includes: source organization, source URL, methodology description, last updated date, and confidence level.

## License

MIT
