import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { OrderTable } from "../components/OrderTable";
import { OrderForm } from "../components/OrderForm";
import { StatCard } from "../components/StatCard";
import { TierBadge } from "../components/TierBadge";
import { Button } from "../components/ui/button";
import {
  ArrowLeft,
  Plus,
  ShoppingCart,
  DollarSign,
  Star,
  Wallet,
  Trash2,
} from "lucide-react";
import { formatCurrency } from "../lib/utils";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/customer/$id")({
  component: CustomerDetailPage,
});

function CustomerDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const customer = useQuery(api.customers.get, {
    id: id as Id<"customers">,
  });
  const orders = useQuery(api.orders.listByCustomer, {
    customerId: id as Id<"customers">,
  });
  const removeCustomer = useMutation(api.customers.remove);
  const [orderFormOpen, setOrderFormOpen] = useState(false);

  if (customer === undefined) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="font-mono text-sm text-muted">Loading...</p>
      </div>
    );
  }

  if (customer === null) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <p className="font-mono text-sm text-muted">Customer not found</p>
        <Link to="/">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
            Back to Customers
          </Button>
        </Link>
      </div>
    );
  }

  const handleDelete = async () => {
    await removeCustomer({ id: id as Id<"customers"> });
    navigate({ to: "/" });
  };

  // Safe access for FlowFields/ComputedFields (not yet computed by backend)
  const c = customer as typeof customer &
    Partial<
      Record<"orderCount" | "totalSpent" | "balanceLCY", number> &
        Record<"tier" | "displayName", string>
    >;
  const tier = c.tier ?? "STANDARD";
  const orderCount = c.orderCount ?? 0;
  const totalSpent = c.totalSpent ?? 0;
  const balanceLCY = c.balanceLCY ?? 0;
  const displayName = c.displayName ?? c.name;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" />
          BACK TO CUSTOMERS
        </Link>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="font-display text-3xl font-bold tracking-wide text-foreground">
              {customer.name}
            </h1>
            <TierBadge tier={tier} />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
            className="text-status-cancelled hover:bg-status-cancelled/10 hover:text-status-cancelled"
          >
            <Trash2 className="mr-1.5 h-3.5 w-3.5" />
            Delete Customer
          </Button>
        </div>
        <p className="mt-1 font-mono text-sm text-muted">{displayName}</p>
      </div>

      {/* Stat Cards */}
      <div className="mb-8 grid grid-cols-4 gap-4">
        <StatCard
          label="Order Count"
          value={String(orderCount)}
          icon={ShoppingCart}
        />
        <StatCard
          label="Total Spent"
          value={formatCurrency(totalSpent)}
          icon={DollarSign}
          accent
        />
        <StatCard
          label="Tier"
          value={tier}
          icon={Star}
          accent={tier === "VIP"}
        />
        <StatCard
          label="Balance LCY"
          value={formatCurrency(balanceLCY)}
          icon={Wallet}
        />
      </div>

      {/* Orders Section */}
      <div className="rounded-lg border bg-surface">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-wide text-foreground">
              Orders
            </h2>
            <p className="font-mono text-xs text-muted">
              {orders ? `${orders.length} orders` : "Loading..."}
            </p>
          </div>
          <Button size="sm" onClick={() => setOrderFormOpen(true)}>
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add Order
          </Button>
        </div>
        {orders ? (
          <OrderTable orders={orders} />
        ) : (
          <div className="py-10 text-center text-muted font-mono text-sm">
            Loading...
          </div>
        )}
      </div>

      {/* Order Form Modal */}
      <OrderForm
        customerId={id as Id<"customers">}
        open={orderFormOpen}
        onOpenChange={setOrderFormOpen}
      />
    </div>
  );
}
