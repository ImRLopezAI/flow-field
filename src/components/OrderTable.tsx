import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { StatusBadge } from "./StatusBadge";
import { formatCurrency } from "../lib/utils";
import { Trash2 } from "lucide-react";
import type { Doc } from "../../convex/_generated/dataModel";

interface OrderTableProps {
  orders: Doc<"orders">[];
}

export function OrderTable({ orders }: OrderTableProps) {
  const updateStatus = useMutation(api.orders.updateStatus);
  const removeOrder = useMutation(api.orders.remove);

  if (orders.length === 0) {
    return (
      <div className="py-10 text-center text-muted">
        <p className="font-mono text-sm">No orders yet</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead>Amount</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Change Status</TableHead>
          <TableHead className="w-[60px]"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order._id}>
            <TableCell className="font-mono font-medium">
              {formatCurrency(order.amount)}
            </TableCell>
            <TableCell>
              <StatusBadge status={order.status} />
            </TableCell>
            <TableCell>
              <Select
                value={order.status}
                onValueChange={(value) =>
                  updateStatus({
                    id: order._id,
                    status: value as "pending" | "completed" | "cancelled",
                  })
                }
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeOrder({ id: order._id })}
                className="text-muted hover:text-status-cancelled"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
