import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        default: "border-transparent bg-gold/15 text-gold",
        secondary: "border-transparent bg-surface-raised text-muted",
        destructive: "border-transparent bg-status-cancelled/15 text-status-cancelled",
        outline: "border-border text-foreground",
        completed: "border-transparent bg-status-completed/15 text-status-completed",
        pending: "border-transparent bg-status-pending/15 text-status-pending",
        cancelled: "border-transparent bg-status-cancelled/15 text-status-cancelled",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
