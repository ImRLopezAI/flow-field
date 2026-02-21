import { Star } from "lucide-react";
import { Badge } from "./ui/badge";

export function TierBadge({ tier }: { tier: string }) {
  if (tier === "VIP") {
    return (
      <Badge variant="default" className="gap-1">
        <Star className="h-3 w-3" />
        VIP
      </Badge>
    );
  }
  return <Badge variant="secondary">STANDARD</Badge>;
}
