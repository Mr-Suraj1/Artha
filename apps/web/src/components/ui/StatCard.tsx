import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
type StatCardProps = {
    label: string;
    value: string;
    icon?: LucideIcon;
    change?: string;
    description?: string;
    tone?: "positive" | "negative" | "neutral";
};
export function StatCard({ label, value, icon: Icon, change, description, tone = "positive", }: StatCardProps) {
    const toneClass = tone === "negative" ? "text-destructive" : tone === "neutral" ? "text-muted-foreground" : "text-success";
    return (<Card className="block rounded-2xl border border-border p-5 shadow-sm ring-0">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        {Icon ? (<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-primary">
            <Icon className="h-4 w-4"/>
          </span>) : null}
      </div>
      <p className="font-display mt-4 text-2xl font-bold tracking-tight">{value}</p>
      {change || description ? (<div className="mt-2 flex items-center gap-1.5 text-xs">
          {change ? <span className={`font-semibold ${toneClass}`}>{change}</span> : null}
          {description ? <span className="text-muted-foreground">{description}</span> : null}
        </div>) : null}
    </Card>);
}
