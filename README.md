# FlowFields Demo

Full-stack CRUD app demonstrating Convex FlowFields end-to-end with a locally-built self-hosted backend and a Vite + React + TypeScript + Tailwind frontend.

## Prerequisites

- Docker & Docker Compose
- [Bun](https://bun.sh)
- [Just](https://github.com/casey/just) (for building the convex package)

## Quick Start

```bash
# 1. Build local convex package (from convex-backend repo)
cd ../convex-backend && just rush build -t convex

# 2. Install dependencies
bun install

# 3. Start Postgres + Convex backend (builds from local repo)
docker compose up -d --build --wait

# 4. Get admin key
ADMIN_KEY=$(docker compose exec -T backend ./generate_admin_key.sh)

# 5. Push schema & start Convex dev server (in one terminal)
bunx convex dev --url http://127.0.0.1:3210 --admin-key $ADMIN_KEY

# 6. Start frontend dev server (in another terminal)
bun run dev
```

Or use the `run.sh` script for steps 1-4:

```bash
./run.sh
```

## What This Demonstrates

- **FlowFields**: `orderCount`, `totalSpent`, `balanceLCY` are cross-table aggregations defined in the schema, computed at read time
- **ComputedFields**: `tier` and `displayName` are row-level expressions derived from FlowField values
- **FlowFilters**: `dateFilter` and `dimensionFilter` are runtime parameters for parameterized aggregations
- **Type Safety**: Write mutations only accept stored fields (`{ name: string }`). FlowFields and ComputedFields are excluded from write types at compile time.
- **Real-time**: When orders change, FlowFields recompute and the UI updates instantly via Convex reactivity.

## Schema

```
customers: { name } + flowFields(orderCount, totalSpent, balanceLCY) + computed(tier, displayName)
orders: { customerId, amount, status } + index(by_customer)
custLedgerEntries: { customerNo, postingDate, globalDimension1, remainingAmtLCY, open }
```

## Stack

- **Backend**: Convex (self-hosted, built from local repo) + PostgreSQL 17
- **Frontend**: Vite + React 19 + TypeScript + Tailwind v4
- **Routing**: TanStack Router (file-based)
- **UI**: shadcn/ui components with dark luxury editorial theme
