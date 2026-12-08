"use client";

import Link from "next/link";
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Plus, Sparkles, Target } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { AppShell } from "@/components/layout/AppShell";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { StatCard } from "@/components/ui/StatCard";
import { useGoals } from "@/lib/plans";
import { transactionTotals, useTransactions } from "@/lib/transactions";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const transactions = useTransactions();
  const goals = useGoals();
  const { income, expenses, balance } = transactionTotals(transactions);
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const rate = new Intl.NumberFormat("en-IN", { style: "percent", maximumFractionDigits: 1 });

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-6 p-5 md:p-8">
        <PageHeader eyebrow="Workspace" title="Dashboard" description="See your balance, activity, and savings in one place." actions={
          <Link href="/savings-goals?add=1" className={buttonVariants({ variant: "outline" })}><Target /> Create goal</Link>
        } />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl bg-[linear-gradient(125deg,#291953,#5634b2)] p-5 text-white shadow-sm">
            <p className="text-sm font-medium text-violet-100">Total balance</p>
            <p className="mt-4 break-words text-3xl font-semibold tracking-tight">{formatCurrency(balance)}</p>
            <p className="mt-2 text-xs text-violet-100">All recorded transactions</p>
          </div>
          <StatCard label="Income" value={formatCurrency(income)} icon={ArrowDownLeft} />
          <StatCard label="Expenses" value={formatCurrency(expenses)} icon={ArrowUpRight} />
          <StatCard label="Savings rate" value={income ? rate.format(balance / income) : "—"} icon={Target} />
        </div>
        <div className="grid items-start gap-4 xl:grid-cols-[1.45fr_1fr]">
          <SectionCard>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold">Recent transactions</h2>
              <Link href="/transactions" className={buttonVariants({ size: "sm", variant: "ghost" })}>View transactions <ArrowRight /></Link>
            </div>
            {recent.length ? (
              <ul className="divide-y divide-border">
                {recent.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div className="min-w-0"><p className="break-words font-medium">{item.description}</p><p className="text-xs text-muted-foreground">{item.category} · {item.date}</p></div>
                    <p className={item.type === "income" ? "text-success" : "text-foreground"}>{item.type === "income" ? "+" : "−"}{formatCurrency(item.amount)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-xl bg-muted p-5">
                <p className="mb-4 text-sm text-muted-foreground">Record an income or expense to see recent activity.</p>
                <Link href="/transactions?add=1" className={buttonVariants({ size: "sm" })}><Plus /> Record a transaction</Link>
              </div>
            )}
          </SectionCard>
          <div className="grid gap-4">
            <SectionCard>
              <h2 className="text-lg font-semibold">Savings goals</h2>
              {goals.length ? <ul className="my-3 space-y-3">{goals.slice(0, 3).map((goal) => (
                <li key={goal.id}>
                  <div className="flex justify-between gap-2 text-sm"><span>{goal.name}</span><span>{formatCurrency(goal.saved)} / {formatCurrency(goal.target)}</span></div>
                  <Progress aria-label={`${goal.name} progress`} className="mt-2 [&_[data-slot=progress-track]]:h-2" value={Math.min(goal.saved, goal.target)} max={goal.target} />
                </li>
              ))}</ul> : <p className="my-3 text-sm text-muted-foreground">Set a target and track each contribution.</p>}
              <Link href={goals.length ? "/savings-goals" : "/savings-goals?add=1"} className={buttonVariants({ size: "sm", variant: "outline" })}>{goals.length ? "View goals" : "Set a savings goal"} <ArrowRight /></Link>
            </SectionCard>
            <SectionCard className="bg-accent">
              <h2 className="flex items-center gap-2 text-lg font-semibold"><Sparkles className="size-4 text-primary" /> Finance Assistant</h2>
              <p className="my-3 text-sm text-muted-foreground">Ask about spending, monthly budgets, or savings progress.</p>
              <Link href="/ai-assistant" className={buttonVariants({ size: "sm" })}>Open assistant <ArrowRight /></Link>
            </SectionCard>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
