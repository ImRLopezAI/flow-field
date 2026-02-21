import { Badge } from "./ui/badge";

const variantMap = {
  completed: "completed",
  pending: "pending",
  cancelled: "cancelled",
} as const;

export function StatusBadge({
  status,
}: {
  status: "completed" | "pending" | "cancelled";
}) {
  return (
    <Badge variant={variantMap[status]}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}
