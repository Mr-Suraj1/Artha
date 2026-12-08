import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
export function SectionCard({ children, className, }: {
    children: React.ReactNode;
    className?: string;
}) {
    return <Card className={cn("block rounded-2xl border border-border p-5 shadow-sm ring-0 md:p-6", className)}>{children}</Card>;
}
