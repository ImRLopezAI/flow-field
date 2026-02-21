import { Link } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { TierBadge } from "./TierBadge";
import { formatCurrency } from "../lib/utils";
import type { Doc } from "../../convex/_generated/dataModel";

interface CustomerTableProps {
  customers: Doc<"customers">[];
}

export function CustomerTable({ customers }: CustomerTableProps) {
  if (customers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted">
        <p className="font-mono text-sm">No customers yet</p>
        <p className="mt-1 text-xs">
          Add a customer or seed demo data to get started.
        </p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead>Name</TableHead>
          <TableHead className="text-right">Orders</TableHead>
          <TableHead className="text-right">Spent</TableHead>
          <TableHead>Tier</TableHead>
          <TableHead>Display Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((customer) => {
          const c = customer as Doc<"customers"> &
            Partial<
              Record<
                "orderCount" | "totalSpent" | "balanceLCY",
                number
              > &
                Record<"tier" | "displayName", string>
            >;
          const tier = c.tier ?? "STANDARD";
          const orderCount = c.orderCount ?? 0;
          const totalSpent = c.totalSpent ?? 0;
          const displayName = c.displayName ?? c.name;

          return (
            <TableRow
              key={c._id}
              className={
                tier === "VIP" ? "border-l-2 border-l-gold/60" : ""
              }
            >
              <TableCell>
                <Link
                  to="/customer/$id"
                  params={{ id: c._id }}
                  className="font-medium text-foreground hover:text-gold transition-colors"
                >
                  {c.name}
                </Link>
              </TableCell>
              <TableCell className="text-right font-mono text-foreground-dim">
                {orderCount}
              </TableCell>
              <TableCell className="text-right font-mono text-foreground-dim">
                {formatCurrency(totalSpent)}
              </TableCell>
              <TableCell>
                <TierBadge tier={tier} />
              </TableCell>
              <TableCell className="text-foreground-dim">
                {displayName}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
