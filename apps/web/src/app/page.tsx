import Link from "next/link";
import { ArrowRight, BarChart3, ChartNoAxesCombined, Layers3, Sparkles, Target, Wallet } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LandingMotion } from "@/components/landing-motion";
import { LandingNavigation, LandingProcess } from "@/components/landing-process";

const features = [
  { title: "See where it goes", description: "Search and categorize transactions, then follow spending trends by month.", icon: BarChart3, href: "/transactions" },
  { title: "Give money a job", description: "Set category limits and track how much room you have left as you spend.", icon: Wallet, href: "/budgets" },
  { title: "Save for what matters", description: "Set a target date and watch each contribution move your goal forward.", icon: Target, href: "/savings-goals" },
  { title: "Ask about your numbers", description: "Get summaries of spending, savings, and goal progress from your records.", icon: Sparkles, href: "/ai-assistant" },
];

export default function Home() {
  return (
    <div className="landing min-h-screen">
      <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight"><Layers3 className="size-5 text-primary" /> ARTHA</Link>
        <LandingNavigation />
        <div className="flex items-center gap-2">
          <Link href="/login" className={buttonVariants({ variant: "ghost" })}>Sign in</Link>
          <Link href="/signup" className={buttonVariants()}>Get started <ArrowRight /></Link>
        </div>
      </header>
      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 pb-12 pt-12 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:pb-20 lg:pt-16">
          <div className="landing-enter relative z-10">
            <Badge variant="outline" className="mb-5 h-auto gap-2 border-primary/25 bg-primary/10 px-3 py-1.5 text-primary"><ChartNoAxesCombined /> Personal finance workspace</Badge>
            <h1 className="max-w-2xl font-display text-[clamp(3rem,6.4vw,6.2rem)] font-semibold leading-[0.99] tracking-[-0.075em]">Make sense of <span className="text-primary">your money.</span></h1>
            <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground sm:text-lg">Track what comes in, plan what goes out, and see how close you are to the things you’re saving for.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className={buttonVariants({ size: "lg" })}>Create your account <ArrowRight /></Link>
              <a href="#features" className={buttonVariants({ size: "lg", variant: "outline" })}>Explore features</a>
            </div>
          </div>
          <LandingMotion />
        </section>
        <section id="features" className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-20 sm:px-8">
          <div className="mb-7 border-t border-border pt-9">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">From daily spending to long-term goals</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, description, icon: Icon, href }) => (
              <Link key={href} href={href} className="landing-feature group flex min-h-48 flex-col rounded-2xl border border-border bg-card p-5">
                <Icon className="mb-5 size-6 text-primary" />
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
                <ArrowRight className="mt-4 size-4 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>
        <LandingProcess />
      </main>
      <footer className="mx-auto flex max-w-7xl items-center justify-between gap-3 border-t border-border px-5 py-7 text-sm text-muted-foreground sm:px-8">
        <Link href="/" className="font-bold text-foreground">ARTHA</Link>
        <Link href="/login" className="hover:text-foreground">Sign in</Link>
      </footer>
    </div>
  );
}
