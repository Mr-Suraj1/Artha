import { cn } from "@/lib/utils";
type PageHeaderProps = {
    eyebrow: string;
    title: string;
    description: string;
    actions?: React.ReactNode;
    className?: string;
};
export function PageHeader({ eyebrow, title, description, actions, className, }: PageHeaderProps) {
    return (<div className={cn("flex flex-col justify-between gap-5 border-b border-border pb-6 md:flex-row md:items-end", className)}>
      <div>
        <p className="mb-2 text-xs font-semibold text-primary">{eyebrow}</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>);
}
