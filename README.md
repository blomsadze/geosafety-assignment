# გადახდების შედარების დეშბორდი

A production-ready financial reconciliation dashboard built for the GeoSafety technical assignment. The app automates matching incoming bank transactions (mocked from the Bank of Georgia API format) against active service contracts, then provides a real-time reconciliation view per company.

## Tech Stack

| Layer         | Technology              |
| ------------- | ----------------------- |
| Framework     | Next.js 16 (App Router) |
| Language      | TypeScript 5 (strict)   |
| Database      | Supabase (PostgreSQL)   |
| Data fetching | TanStack Query v5       |
| Validation    | Zod v4                  |
| Animation     | Framer Motion v12       |
| Styling       | Tailwind CSS v4         |

## Features

- **Auto-matching via Supabase RPC** — a Postgres stored procedure (`auto_match_transactions`) performs batch matching server-side
- **7-column transaction table** — date, sender, INN, amount, status, matched company, action; sortable by date and amount
- **Month navigation** — pill-tab switcher across April–June 2026; all stats, the transaction table, and the reconciliation report reflect the selected month
- **Expected vs Actual reconciliation** — per-company breakdown with payment progress bars, difference highlighting, and reconciliation status labels
- **URL-driven filters** — month, status, and search query are stored in the URL via `useSearchParams`; Zod validates and sanitizes all params
- **Real-time cache invalidation** — TanStack Query invalidates `["transactions"]` after auto-match and manual status changes
- **CSV export** — reconciliation summary download with BOM for Georgian character support
- **Premium dark UI** — glass-morphism cards, gradient stat cards with colored glow, animated entrance and hover effects

## Quickstart

```bash
git clone https://github.com/blomsadze/geosafety-assignment.git
cd geosafety-assignment
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_yourkey
```

## Database Seeds

Run these in order in the Supabase SQL Editor:

1. **`seed_schema.sql`** — creates tables, indexes, adds 15 companies and 18 contracts
2. **`seed_transactions.sql`** — inserts 89 bank transactions across April–June 2026 (all start as `unmatched`)

The seed data includes edge cases: partial payments, prepayments, duplicate transfers, sender name variations with the same INN, and 12 transactions from unknown senders.

## Scripts

```bash
npm run dev          # development server
npm run build        # production build
npm run type-check   # TypeScript check (no emit)
npm run lint         # ESLint
```

## Architecture & Key Decisions

### Matching logic — database-side RPC

Matching runs inside a Postgres stored procedure (`auto_match_transactions`) called via `supabase.rpc()`. This keeps the logic atomic, avoids round-trips for each transaction, and lets the DB enforce integrity constraints. The rule is simple: `sender_inn = company.tax_id` → `status = 'matched'`, `match_method = 'inn_exact'`, `match_confidence = 1.00`.

### State management — single hook, one source of truth

All filter state, data, and mutations flow through `useDashboardState`. URL params carry `month`, `status`, and `search` (deep-linkable, Zod-validated). Sort state (`sortField`, `sortDirection`) is local `useState` — sort preference is session-ephemeral and doesn't warrant URL serialization. Filtering and sorting run in a single `useMemo` pass so there is no intermediate re-render between filter and sort changes.

### Component architecture

`DashboardContent` is the only stateful container — it calls the hook and fans data down to pure presentational components (`StatsBar`, `ReconciliationSummaryTable`, `TransactionTable`, `DashboardControls`). All UI primitives (`StatCard`, `StatusBadge`, etc.) are stateless and reusable.
