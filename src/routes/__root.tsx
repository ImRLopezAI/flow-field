import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Zap, Users } from "lucide-react";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="flex w-56 flex-col border-r border-border bg-surface">
        {/* Brand */}
        <div className="border-b border-border px-5 py-5">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-gold" />
            <span className="font-display text-base font-bold tracking-[0.15em] text-foreground">
              FLOWFIELD
            </span>
          </div>
          <p className="mt-1 font-mono text-[10px] tracking-wider text-muted">
            REAL-TIME AGGREGATIONS
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-foreground-dim transition-colors hover:bg-surface-raised hover:text-foreground [&.active]:bg-gold-subtle [&.active]:text-gold"
          >
            <Users className="h-4 w-4" />
            Customers
          </Link>
        </nav>

        {/* Footer */}
        <div className="border-t border-border p-4">
          <p className="font-mono text-[10px] text-muted">
            convex flowfields demo
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
