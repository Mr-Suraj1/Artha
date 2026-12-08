"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChartNoAxesCombined, Receipt, Sparkles, Wallet } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";

const steps = [
  { title: "Record a transaction", description: "Enter an income or expense, pick a category, and save it. ARTHA adds it to the dashboard and that month’s totals.", icon: Receipt, action: "Add a transaction", href: "/transactions?add=1", sample: "Food · ₹450", detail: "Recorded as an expense" },
  { title: "Set a budget", description: "Pick a spending category and set its monthly limit. Expenses in that category count toward the limit as you record them.", icon: Wallet, action: "Set a budget", href: "/budgets", sample: "₹450 of ₹2,000", detail: "Food budget used this month" },
  { title: "Review spending", description: "Select a month to compare income and expenses, see category shares, and find the biggest transactions.", icon: ChartNoAxesCombined, action: "Open analytics", href: "/analytics", sample: "Food · 45% of spending", detail: "Example monthly category share" },
  { title: "Make a change in chat", description: "Ask the assistant to update your Food budget. Check the category and new limit, then apply the change from chat.", icon: Sparkles, action: "Open the assistant", href: "/ai-assistant", sample: "₹2,000 → ₹2,500", detail: "Budget change ready to review" },
];

export function LandingNavigation() {
  return (
    <NavigationMenu aria-label="Main navigation" className="text-muted-foreground">
      <NavigationMenuList>
        <NavigationMenuItem className="hidden sm:block"><NavigationMenuLink href="#features">Features</NavigationMenuLink></NavigationMenuItem>
        <NavigationMenuItem><NavigationMenuLink href="#how-it-works">How it works</NavigationMenuLink></NavigationMenuItem>
        <NavigationMenuItem className="hidden lg:block"><NavigationMenuLink render={<Link href="/analytics" />}>Analytics</NavigationMenuLink></NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export function LandingProcess() {
  const [selected, setSelected] = useState(0);
  const { title, description, icon: Icon, action, href, sample, detail } = steps[selected];
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-20 sm:px-8">
      <div className="border-t border-border pt-9">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How it works</h2>
        <p className="mt-3 text-muted-foreground">Try each step to see how a transaction turns into a spending decision.</p>
      </div>
      <div className="mt-7 grid gap-4 md:grid-cols-[1fr_1.6fr]">
        <div role="group" aria-label="Process steps" className="grid gap-2 sm:grid-cols-2 md:grid-cols-1">
          {steps.map(({ title: label, icon: StepIcon }, index) => (
            <Button key={label} variant={selected === index ? "secondary" : "outline"} className="justify-start" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <StepIcon /> {label}
            </Button>
          ))}
        </div>
        <Card className="gap-3 border border-border p-5 sm:p-7" aria-live="polite">
          <Icon className="size-6 text-primary" />
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="max-w-xl leading-6 text-muted-foreground">{description}</p>
          <div className="rounded-xl border border-border bg-muted/60 px-4 py-3">
            <p className="font-semibold text-primary">{sample}</p><p className="text-xs text-muted-foreground">{detail}</p>
          </div>
          <Link href={href} className={buttonVariants({ size: "sm", className: "w-fit" })}>{action} <ArrowRight /></Link>
        </Card>
      </div>
    </section>
  );
}
