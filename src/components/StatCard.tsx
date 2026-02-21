import { Card, CardContent } from "./ui/card";
import type { LucideIcon } from "lucide-react";
import { cn } from "../lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  accent?: boolean;
}

export function StatCard({ label, value, icon: Icon, accent }: StatCardProps) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden",
        accent && "border-gold/30",
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {label}
            </p>
            <p
              className={cn(
                "font-mono text-2xl font-semibold tracking-tight",
                accent ? "text-gold" : "text-foreground",
              )}
            >
              {value}
            </p>
          </div>
          <Icon
            className={cn(
              "h-5 w-5",
              accent ? "text-gold/40" : "text-muted/40",
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
}
