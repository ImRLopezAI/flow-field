import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { CustomerTable } from "../components/CustomerTable";
import { CustomerForm } from "../components/CustomerForm";
import { Button } from "../components/ui/button";
import { Plus, Database } from "lucide-react";

export const Route = createFileRoute("/")({
  component: CustomersPage,
});

function CustomersPage() {
  const customers = useQuery(api.customers.list);
  const [formOpen, setFormOpen] = useState(false);
  const seed = useMutation(api.seed.seed);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-[0.12em] text-foreground">
            CUSTOMERS
          </h1>
          <p className="mt-1 font-mono text-xs text-muted">
            {customers ? `${customers.length} records` : "Loading..."}
            {" · "}
            FlowFields update in real-time
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => seed({})}
          >
            <Database className="mr-1.5 h-3.5 w-3.5" />
            Seed Demo Data
          </Button>
          <Button size="sm" onClick={() => setFormOpen(true)}>
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add Customer
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-surface">
        {customers ? (
          <CustomerTable customers={customers} />
        ) : (
          <div className="py-20 text-center text-muted font-mono text-sm">
            Loading...
          </div>
        )}
      </div>

      {/* Form modal */}
      <CustomerForm open={formOpen} onOpenChange={setFormOpen} />
    </div>
  );
}
