#!/usr/bin/env bash
set -euo pipefail

echo "=== FlowFields Demo ==="
echo ""

# Step 1: Ensure convex npm package is built
echo "Building local convex package..."
(cd ../convex-backend && just rush build -t convex)

# Step 2: Install deps if needed
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  bun install
fi

# Step 3: Start Postgres + backend
echo "Starting backend..."
docker compose up -d --wait

# Step 4: Generate admin key
ADMIN_KEY=$(docker compose exec -T backend ./generate_admin_key.sh | grep -v "Admin key:" | tr -d '[:space:]')

echo ""
echo "Backend running on http://127.0.0.1:3210 (PostgreSQL)"
echo "Admin key: $ADMIN_KEY"
echo ""
echo "Run in another terminal:"
echo "  cd $(pwd)"
echo "  bunx convex dev --url http://127.0.0.1:3210 --admin-key $ADMIN_KEY"
echo ""
echo "Then start the frontend:"
echo "  bun run dev"
