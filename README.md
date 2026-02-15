<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Archestra.AI-MCP_Gateway-FF6B35?style=for-the-badge" alt="Archestra.AI" />
</p>

<h1 align="center">⚡ DarkPulse</h1>
<h3 align="center">Hyper-Local Autonomous Dark Store Orchestrator</h3>

<p align="center">
  <em>The heartbeat of hyper-local fulfillment — powered by trend intelligence, density mapping, and AI orchestration.</em>
</p>

<p align="center">
  <a href="#-the-problem">Problem</a> •
  <a href="#-the-solution">Solution</a> •
  <a href="#-how-it-works">How It Works</a> •
  <a href="#%EF%B8%8F-architecture">Architecture</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-database-schema">Database</a> •
  <a href="#-api-reference">API</a>
</p>

---

## 🔴 The Problem

**40 million Americans live in food deserts** — urban neighborhoods where the nearest grocery store is over a mile away.

Residents in areas like **East Flatbush** (Brooklyn), **Englewood** (Chicago), and **Third Ward** (Houston) pay more, travel farther, and have fewer options for fresh food and essentials. Traditional retail avoids these areas due to perceived low margins, leaving **massive unmet demand**.

Meanwhile, **dark stores** (micro-fulfillment centers for rapid delivery) are booming — but they're concentrated in affluent neighborhoods where competition is fierce, **not** in the underserved communities that need them most.

```
  💰 Affluent Areas                    🏚️ Underserved Areas
  ┌─────────────────────┐              ┌─────────────────────┐
  │ ✅ Gopuff            │              │ ❌ No dark stores    │
  │ ✅ Amazon Fresh       │              │ ❌ No quick commerce │
  │ ✅ Instacart          │              │ ❌ Limited grocery   │
  │ ✅ DoorDash Mart      │              │ ❌ Higher prices     │
  │                       │              │                     │
  │   5+ delivery options │              │   0 delivery options│
  └─────────────────────┘              └─────────────────────┘
         Over-served                        Under-served
```

> **The gap is clear:** No one is building fulfillment infrastructure for the neighborhoods that need it most.

---

## 💡 The Solution

**DarkPulse** identifies underserved city blocks using **density mapping** and **fulfillment gap analysis**, then orchestrates an entire dark store network to serve them — from site selection to inventory stocking to real-time trend intelligence.

Think of it as the **"Shopify for dark stores"** — a platform that lets any entrepreneur launch a micro-fulfillment center in an underserved neighborhood in under 30 days.

### What makes DarkPulse different?

| | Traditional Approach | DarkPulse |
|---|---|---|
| **Site Selection** | Based on rent cost | Based on population density + unmet demand |
| **Inventory** | Generic catalogs | Trend-powered, zone-specific stocking |
| **Target Areas** | Affluent neighborhoods | Underserved communities with high demand gaps |
| **Data Sources** | Internal sales data only | YouTube, search trends, social, Google Maps |
| **Operator Model** | Owned & operated (capital heavy) | Platform for any entrepreneur (asset-light) |

---

## 🔄 How It Works

DarkPulse operates in **4 connected stages**, each feeding data to the next:

```
┌──────────────────────────────────────────────────────────────────────┐
│                        DARKPULSE PIPELINE                            │
│                                                                      │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐          │
│   │  1. ZONE     │    │  2. TREND    │    │  3. STORE    │          │
│   │  DISCOVERY   │───▶│  INTELLIGENCE│───▶│  ORCHESTRATION│         │
│   │              │    │              │    │              │          │
│   │ • Density    │    │ • YouTube    │    │ • Site plan  │          │
│   │ • Income     │    │ • Search     │    │ • Setup      │          │
│   │ • Competitors│    │ • Social     │    │ • Inventory  │          │
│   │ • Gaps       │    │ • Maps       │    │ • Orders     │          │
│   └──────────────┘    └──────────────┘    └──────────────┘          │
│          │                    │                    │                  │
│          ▼                    ▼                    ▼                  │
│   ┌─────────────────────────────────────────────────────┐           │
│   │           4. DATA-DRIVEN STOCKING                    │           │
│   │                                                      │           │
│   │  Trend signals + zone demographics = what to stock   │           │
│   │  where, reducing waste and maximizing relevance      │           │
│   └─────────────────────────────────────────────────────┘           │
└──────────────────────────────────────────────────────────────────────┘
```

### Stage Breakdown

| Stage | What It Does | Example |
|---|---|---|
| **1. Zone Discovery** | Analyzes population density, median income, competitor proximity, and fulfillment gaps to find neighborhoods with the highest unmet demand | East Flatbush: 85K people, $38K median income, 0 dark stores within 2 km → **fulfillment gap: 0.87** |
| **2. Trend Intelligence** | Monitors YouTube, search trends, social media, and Google Maps in real-time to detect what products each zone actually wants | "Dubai chocolate bar" trending in East Flatbush, "affordable diapers" trending in Watts |
| **3. Store Orchestration** | Manages the full lifecycle of micro-fulfillment centers: site planning → setup → active operations → inventory → orders | Store #3 in Englewood: 1,200 sqft, 500 SKUs, 45 orders/day, $12K revenue/month |
| **4. Data-Driven Stocking** | Combines trend signals with zone demographics to decide what to stock where, reducing waste and maximizing relevance | Zone demand score 0.91 + "protein bars" trending → auto-restock triggered |

---

## 🏗️ Architecture

DarkPulse is powered by **[Archestra.AI](https://archestra.ai)** as a central **MCP (Model Context Protocol)** hub, connecting **7+ MCP servers** that enable AI agents to coordinate across the entire venture-building pipeline:

```
                          ┌──────────────────────────┐
                          │      Archestra.AI         │
                          │    MCP Gateway + Agent    │
                          │       Builder             │
                          └─────────┬────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
              ┌─────▼─────┐  ┌─────▼─────┐  ┌─────▼─────┐
              │ PostgreSQL │  │  YouTube  │  │  GitHub   │
              │    MCP     │  │    MCP    │  │    MCP    │
              │            │  │           │  │           │
              │ Zones      │  │ Trend     │  │ Infra &   │
              │ Stores     │  │ signals   │  │ deploy    │
              │ Inventory  │  │ from      │  │ management│
              │ Orders     │  │ viral     │  │           │
              │ Trends     │  │ videos    │  │           │
              └────────────┘  └───────────┘  └───────────┘
                    │               │               │
              ┌─────▼─────┐  ┌─────▼─────┐  ┌─────▼─────┐
              │  Memory   │  │ Filesystem│  │ Sequential│
              │    MCP    │  │    MCP    │  │ Thinking  │
              │           │  │           │  │    MCP    │
              │ Knowledge │  │ Data      │  │           │
              │ graph for │  │ pipeline  │  │ Multi-step│
              │ market    │  │ file      │  │ strategic │
              │ intel     │  │ operations│  │ reasoning │
              └───────────┘  └───────────┘  └───────────┘
                                    │
                              ┌─────▼─────┐
                              │Everything │
                              │    MCP    │
                              │           │
                              │ System    │
                              │ ops &     │
                              │ monitoring│
                              └───────────┘
```

> **65+ tools** are available through the MCP gateway, enabling AI agents to research markets, create databases, generate code, manage inventory, and orchestrate store operations — all autonomously.

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | Next.js 16, React 19 | Server-side rendering, App Router, React Server Components |
| **Styling** | Tailwind CSS 4, shadcn/ui | Dark-themed dashboard UI with Radix UI primitives |
| **Language** | TypeScript 5 | End-to-end type safety |
| **Database** | PostgreSQL | 9 normalized tables for zones, stores, inventory, orders, trends |
| **ORM** | `pg` (node-postgres) | Direct SQL queries with connection pooling |
| **AI Platform** | Archestra.AI | MCP gateway connecting 7 servers with 65+ tools |
| **Infrastructure** | Docker, Kubernetes (KinD) | Container orchestration via Archestra control plane |
| **Icons** | Lucide React | Consistent icon system across the dashboard |

---

## 📊 Dashboard Pages

DarkPulse ships with a **5-page operational dashboard**:

| Page | Route | What You See |
|---|---|---|
| **Dashboard** | `/` | KPI cards (active stores, orders, revenue, zones), store status table, recent trends |
| **Stores** | `/stores` | All micro-fulfillment centers with status, size, rent, SKU capacity, daily orders |
| **Inventory** | `/inventory` | Per-store stock levels, reorder alerts, quantity vs. capacity, last restocked timestamps |
| **Trends** | `/trends` | Real-time trend signals from YouTube, search, social — signal scores and category hints |
| **Zones** | `/zones` | Geographic zones with population, income, fulfillment gaps, and demand scores |

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Installation |
|---|---|---|
| **Node.js** | 18+ | [nodejs.org](https://nodejs.org) |
| **PostgreSQL** | 14+ | [postgresql.org](https://www.postgresql.org/download/) or `brew install postgresql` |
| **npm** | 9+ | Comes with Node.js |

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/venture-architect.git
cd venture-architect
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up the Database

Create a PostgreSQL database called `darkpulse`:

```bash
createdb darkpulse
```

Apply the schema:

```bash
psql -d darkpulse -f schema.sql
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
DATABASE_URL=postgresql://your_username@localhost:5432/darkpulse
```

> Replace `your_username` with your PostgreSQL username.

### 5. Seed the Database (Optional)

Populate the database with sample data (zones, stores, products, inventory, trends, orders):

```bash
npx tsx src/lib/seed.ts
```

This seeds:
- **5 zones** — East Flatbush, Englewood, Third Ward, Watts, Anacostia
- **5 stores** — One per zone with realistic operational data
- **12 products** — Across 7 categories (Grocery, Snacks, Beverages, etc.)
- **30+ inventory items** — Distributed across stores
- **10 trend signals** — From YouTube, search, social, and Google Maps
- **15 orders** — With line items for each store

### 6. Start the Development Server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🗄 Database Schema

DarkPulse uses **9 normalized PostgreSQL tables** designed for operational intelligence:

```
┌──────────┐     ┌──────────┐     ┌──────────────────┐
│  zones   │────▶│  stores  │────▶│  store_inventory  │
│          │     │          │     │                    │
│ id       │     │ id       │     │ store_id           │
│ name     │     │ zone_id  │     │ product_id         │
│ city     │     │ name     │     │ quantity           │
│ state    │     │ address  │     │ reorder_point      │
│ lat/lng  │     │ size     │     │ max_quantity       │
│ demand   │     │ rent     │     └────────────────────┘
│ gap      │     │ status   │               │
└──────────┘     └──────────┘               │
      │                │              ┌─────▼──────┐
      │                │              │  products  │
      │                │              │            │
      │                ▼              │ id         │
      │          ┌──────────┐        │ name       │
      │          │  orders  │        │ sku        │
      │          │          │        │ unit_cost  │
      │          │ store_id │        │ unit_price │
      │          │ status   │        │ category   │
      │          │ total    │        └────────────┘
      │          └──────────┘               │
      │                │              ┌─────▼──────────┐
      │                ▼              │  categories    │
      │          ┌──────────────┐    │                │
      │          │  order_items │    │ id             │
      │          │              │    │ name           │
      │          │ order_id     │    │ slug           │
      │          │ product_id   │    └────────────────┘
      │          │ quantity     │
      │          └──────────────┘
      │
      ▼
┌──────────────────┐    ┌──────────────────┐
│  trend_signals   │    │ density_snapshots │
│                  │    │                  │
│ zone_id          │    │ zone_id          │
│ source           │    │ population_density│
│ keyword          │    │ foot_traffic     │
│ signal_score     │    │ competitor_count │
│ volume           │    │ nearest_store_km │
└──────────────────┘    └──────────────────┘
```

> **Full schema** available in [`schema.sql`](schema.sql)

---

## 📡 API Reference

All API routes are under `/api` and return JSON:

| Endpoint | Method | Description |
|---|---|---|
| `GET /api/health` | GET | Database connection status, table count, record counts |
| `GET /api/kpis` | GET | Dashboard KPIs — active stores, total orders, revenue, zone count, alerts |
| `GET /api/zones` | GET | All zones with density, demand scores, and fulfillment gaps |
| `GET /api/stores` | GET | All stores with zone info, order counts, and revenue metrics |
| `GET /api/inventory` | GET | Inventory levels across all stores with product details |
| `GET /api/trends` | GET | Recent trend signals with source, score, and category hints |

### Example: Health Check

```bash
curl http://localhost:3000/api/health
```

```json
{
  "status": "connected",
  "tables": 8,
  "records": {
    "zones": 5,
    "stores": 5,
    "products": 12,
    "inventory": 30,
    "trends": 10,
    "orders": 15
  }
}
```

---

## 📂 Project Structure

```
venture-architect/
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── api/                # RESTful API routes
│   │   │   ├── health/         #   └─ Database health check
│   │   │   ├── kpis/           #   └─ Dashboard KPIs
│   │   │   ├── zones/          #   └─ Zone management
│   │   │   ├── stores/         #   └─ Store management
│   │   │   ├── inventory/      #   └─ Inventory tracking
│   │   │   └── trends/         #   └─ Trend signals
│   │   ├── stores/             # Stores page
│   │   ├── inventory/          # Inventory page
│   │   ├── trends/             # Trends page
│   │   ├── zones/              # Zones page
│   │   ├── layout.tsx          # Root layout with sidebar
│   │   ├── page.tsx            # Dashboard (home page)
│   │   └── globals.css         # Global styles + design tokens
│   ├── components/
│   │   ├── sidebar.tsx         # Navigation sidebar with DB status
│   │   └── ui/                 # shadcn/ui components
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── progress.tsx
│   │       ├── select.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       └── ...
│   └── lib/
│       ├── db.ts               # PostgreSQL connection pool
│       ├── types.ts            # TypeScript type definitions
│       ├── utils.ts            # Utility functions (cn)
│       ├── data.ts             # Static/mock data
│       ├── seed.ts             # Database seeding script
│       └── queries/            # SQL query functions
│           ├── kpis.ts
│           ├── zones.ts
│           ├── stores.ts
│           ├── inventory.ts
│           ├── trends.ts
│           └── products.ts
├── schema.sql                  # PostgreSQL schema (9 tables)
├── BRAND_KIT.json              # Brand colors, typography, copy
├── MARKET_REPORT.md            # Competitive analysis & market sizing
├── .env.local                  # Environment variables (not committed)
├── package.json
└── tsconfig.json
```

---

## 📈 Market Opportunity

| Metric | Value |
|---|---|
| Dark Store Orchestration Market (2026) | **$5.7B** |
| Projected Market Size (2036) | **$28.6B** |
| CAGR (2026–2036) | **17.9%** |
| Micro-Fulfillment Market (2025) | **$8.3B** |

> Full competitive analysis available in [`MARKET_REPORT.md`](MARKET_REPORT.md)

---

## 🧩 The DarkPulse Moat

No existing player combines all three pillars:

```
┌─────────────────────────────────────────────────────┐
│                 WHY DARKPULSE WINS                   │
├─────────────────┬──────────────────┬────────────────┤
│  TREND SIGNALS  │  DENSITY MAPS   │  ORCHESTRATION │
│  (YouTube/Web)  │  (Geo-Spatial)  │  (Ops Platform)│
├─────────────────┼──────────────────┼────────────────┤
│ What's trending │ Where people are │ Run the store  │
│ in this block?  │ underserved?     │ autonomously   │
└─────────────────┴──────────────────┴────────────────┘
```

**Product gaps we fill:**
1. **No trend-to-inventory pipeline** — Nobody uses YouTube/social trend data to pre-stock dark stores
2. **No density-gap analysis** — Competitors pick locations by rent cost, not underserved demand
3. **No 3rd-party orchestration** — No "Shopify for dark stores" for independent entrepreneurs
4. **Underserved areas ignored** — Current models exclude low-income neighborhoods entirely

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <strong>Your neighborhood is waiting. Start your DarkPulse in 30 days.</strong>
</p>

<p align="center">
  Built with ❤️ for underserved communities
</p>
