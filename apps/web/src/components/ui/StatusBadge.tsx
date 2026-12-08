export function StatusBadge({ children, tone = "success", }: {
    children: React.ReactNode;
    tone?: "success" | "warning" | "danger" | "neutral";
}) {
    const classes = {
        success: "border border-success/30 bg-success/10 text-success",
        warning: "border border-warning/30 bg-warning/10 text-warning-foreground",
        danger: "border border-destructive/30 bg-destructive/10 text-destructive",
        neutral: "border border-border bg-muted text-muted-foreground",
    };
    return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${classes[tone]}`}>{children}</span>;
}
