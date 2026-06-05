# CryptoDash - Cryptocurrency Tracking & Analytics Dashboard

A production-ready cryptocurrency tracking and analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, **Redux Toolkit**, **TanStack Query**, **Axios**, and **Recharts**.

## Features

- **Dashboard** - Top cryptocurrencies from CoinGecko API with image, name, symbol, price, market cap, volume, and 24h change
- **Real-Time Data** - Auto-refreshing market data with loading/error states
- **Search & Filtering** - Search by name/symbol, sort by market cap, price, or change
- **Analytics** - Line chart (7-day), area chart (30-day), pie chart for portfolio
- **Portfolio Tracker** - Add holdings, localStorage persistence, P&L calculations
- **State Management** - Redux Toolkit (crypto, portfolio, UI slices)
- **Data Fetching** - TanStack Query with caching + Axios
- **Dark Mode** - Full dark mode with persistence
- **Watchlist** - Star favorite coins
- **Trending Coins** + **Top Gainers/Losers**
- **Responsive** - Mobile, tablet, desktop
- **Performance** - React.memo, useMemo, lazy loading

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 15 | React framework (App Router) |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Redux Toolkit | Global state management |
| TanStack Query | Server state & caching |
| Axios | HTTP client |
| Recharts | Data visualization |
| CoinGecko API | Cryptocurrency market data |
| Lucide React | Icons |

## Project Structure

```
crypto-dashboard/
├── public/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main app entry (QueryClient + Redux + Layout)
│   │   ├── globals.css         # Tailwind + custom styles
│   │   ├── loading.tsx         # Loading spinner
│   │   └── error.tsx           # Error boundary
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.tsx      # Top navigation bar
│   │   │   ├── Sidebar.tsx     # Side navigation
│   │   │   └── Layout.tsx      # Main layout orchestrator
│   │   ├── Dashboard/
│   │   │   ├── CryptoCard.tsx  # Individual coin card
│   │   │   ├── CryptoGrid.tsx  # Grid of coin cards
│   │   │   ├── SearchBar.tsx   # Search input
│   │   │   ├── FilterControls.tsx # Sort dropdown
│   │   │   ├── Pagination.tsx  # Page navigation
│   │   │   ├── StatsOverview.tsx # Market stats cards
│   │   │   ├── TrendingCoins.tsx # Trending section
│   │   │   └── TopGainersLosers.tsx # Best/worst performers
│   │   ├── Charts/
│   │   │   ├── PriceLineChart.tsx  # 7-day line chart
│   │   │   ├── TrendAreaChart.tsx  # 30-day area chart
│   │   │   └── PortfolioPieChart.tsx # Portfolio distribution
│   │   ├── Portfolio/
│   │   │   ├── PortfolioTracker.tsx # Full portfolio view
│   │   │   └── AddHoldingForm.tsx   # Add coin form
│   │   ├── Watchlist/
│   │   │   └── Watchlist.tsx  # Starred coins list
│   │   └── UI/
│   │       ├── Card.tsx, Button.tsx, Input.tsx, Select.tsx
│   │       ├── Badge.tsx, Skeleton.tsx, ErrorState.tsx
│   │       └── ThemeToggle.tsx
│   ├── services/
│   │   ├── api.ts              # Axios instance
│   │   ├── coinGecko.ts        # CoinGecko API functions
│   │   └── localStorage.ts     # localStorage helpers
│   ├── store/
│   │   ├── index.ts            # Redux store config
│   │   ├── provider.tsx        # Redux Provider wrapper
│   │   ├── hooks.ts            # Typed hooks
│   │   └── slices/
│   │       ├── cryptoSlice.ts  # Crypto data state
│   │       ├── portfolioSlice.ts # Portfolio state
│   │       └── uiSlice.ts      # UI state (dark mode, watchlist)
│   ├── hooks/
│   │   ├── useCryptoData.ts    # TanStack Query hooks
│   │   ├── usePortfolio.ts     # Portfolio calculations
│   │   └── useWatchlist.ts     # Watchlist actions
│   ├── types/
│   │   ├── crypto.ts           # Crypto types
│   │   ├── portfolio.ts        # Portfolio types
│   │   └── chart.ts            # Chart types
│   └── utils/
│       ├── formatters.ts       # Price, market cap formatters
│       ├── constants.ts        # API URLs, config, colors
│       └── helpers.ts          # Sort, filter, paginate
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config.ts
└── vercel.json
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: 20 LTS)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd crypto-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## API Usage

This app uses the **CoinGecko Free API** (no API key required).

### Endpoints Used

| Endpoint | Description |
|----------|-------------|
| `/coins/markets` | Top coins by market cap with sparkline data |
| `/coins/{id}` | Individual coin detail |
| `/coins/{id}/market_chart` | Historical price data |
| `/search/trending` | Trending search coins |

### Rate Limits

CoinGecko's free tier has rate limits (~10-30 calls/min). The app handles 429 responses with automatic retry after 30s.

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repo in Vercel
3. Vercel auto-detects Next.js - no config needed
4. Deploy

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Manual Build

```bash
npm run build
# Deploy the .next/ directory to your hosting
```

## Performance Optimizations

- **React.memo** on all components to prevent unnecessary re-renders
- **useMemo** for computed values (filtered/sorted coins, portfolio summaries, chart data)
- **Lazy loading** (`React.lazy`) for Portfolio and Chart components
- **TanStack Query** caching with 30s stale time and 60s refetch interval
- **CoinGecko API** retry on 429 rate limit with exponential backoff
- **Optimized bundle** via Next.js automatic code splitting

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Next.js 15 App                    │
├─────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌────────────┐  ┌──────────────┐ │
│  │  TanStack   │  │   Redux    │  │   Recharts   │ │
│  │   Query     │  │   Toolkit  │  │              │ │
│  │ (caching)   │  │  (state)   │  │ (charts)     │ │
│  └──────┬──────┘  └─────┬──────┘  └──────────────┘ │
│         │               │                           │
│  ┌──────▼───────────────▼──────┐                    │
│  │        Components           │                    │
│  │  (Dashboard / Charts /      │                    │
│  │   Portfolio / Watchlist)    │                    │
│  └─────────────┬───────────────┘                    │
│                │                                    │
│  ┌─────────────▼───────────────┐                    │
│  │         Services            │                    │
│  │   Axios → CoinGecko API     │                    │
│  │   localStorage              │                    │
│  └─────────────────────────────┘                    │
└─────────────────────────────────────────────────────┘
```

## License

MIT
