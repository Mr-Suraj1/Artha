"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownLeft, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Wallet } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { StatCard } from "@/components/ui/StatCard";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { categories, transactionTotals, useTransactions } from "@/lib/transactions";
import { formatCurrency, localDate } from "@/lib/utils";

const monthName = new Intl.DateTimeFormat("en-IN", { month: "short" });
const share = new Intl.NumberFormat("en-IN", { style: "percent", maximumFractionDigits: 1 });
const colors = ["#ad92fa", "#73dfb4", "#f0bc72", "#ff94ad", "#a1b8ff", "#f6a8f2", "#73d6e8", "#f4db91"];

function adjacent(month: string, offset: number) {
  const [year, period] = month.split("-").map(Number);
  return new Date(year, period - 1 + offset, 1);
}

function delta(current: number, before: number) {
  const change = (Math.round(current * 100) - Math.round(before * 100)) / 100;
  return change === 0 ? "Same as previous month" : `${change > 0 ? "+" : "−"}${formatCurrency(Math.abs(change))} vs previous month`;
}

export default function AnalyticsPage() {
  const transactions = useTransactions();
  const [month, setMonth] = useState(() => localDate().slice(0, 7));
  const [range, setRange] = useState(6);
  const monthly = transactions.filter(({ date }) => date.startsWith(month));
  const totals = transactionTotals(monthly);
  const prior = transactionTotals(transactions.filter(({ date }) => date.startsWith(localDate(adjacent(month, -1)).slice(0, 7))));
  const spending = categories.map((category, index) => ({
    category, color: colors[index],
    amount: transactionTotals(monthly.filter((item) => item.category === category)).expenses,
  })).filter((item) => item.amount > 0).sort((a, b) => b.amount - a.amount);
  let position = 0;
  const segments = [];
  for (const { color, amount } of spending) {
    const start = position;
    position += amount / totals.expenses * 100;
    segments.push(`${color} ${start}% ${Math.min(position, 100)}%`);
  }
  const trend = Array.from({ length: range }, (_, index) => {
    const date = adjacent(month, index - range + 1);
    const key = localDate(date).slice(0, 7);
    return { key, label: monthName.format(date), ...transactionTotals(transactions.filter((item) => item.date.startsWith(key))) };
  });
  const scale = Math.max(1, ...trend.flatMap(({ income, expenses }) => [income, expenses]));
  const top = monthly.filter(({ type }) => type === "expense").sort((a, b) => b.amount - a.amount).slice(0, 5);

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-5 p-5 md:p-8">
        <PageHeader eyebrow="Finance / Analytics" title="Analytics" description="Compare your cash flow and see where your money went." actions={
          <Input className="h-10" aria-label="Analytics month" type="month" value={month} min="1900-01" max="9999-12" onChange={(event) => {
            if (/^\d{4}-(0[1-9]|1[0-2])$/.test(event.target.value)) setMonth(event.target.value);
          }} />
        } />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Income" value={formatCurrency(totals.income)} description={delta(totals.income, prior.income)} icon={ArrowDownLeft} />
          <StatCard label="Expenses" value={formatCurrency(totals.expenses)} description={delta(totals.expenses, prior.expenses)} icon={ArrowUpRight} />
          <StatCard label="Net cash flow" value={formatCurrency(totals.balance)} description={delta(totals.balance, prior.balance)} icon={Wallet} />
          <StatCard label="Savings rate" value={totals.income ? share.format(totals.balance / totals.income) : "—"} description={totals.income ? "Share of income retained" : "Available after recording income"} icon={ChartNoAxesCombined} />
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
          <SectionCard>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h2 className="text-xl font-semibold">Cash flow trend</h2><p className="text-sm text-muted-foreground">Select a month to inspect its activity.</p></div>
              <div role="group" aria-label="Trend range" className="flex gap-1">
                {[3, 6, 12].map((value) => <Button key={value} size="sm" variant={range === value ? "secondary" : "ghost"} aria-pressed={range === value} onClick={() => setRange(value)}>{value}M</Button>)}
              </div>
            </div>
            <div className="mt-5 overflow-x-auto">
              <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${range}, minmax(29px, 1fr))` }}>
                {trend.map((entry) => (
                  <button key={entry.key} type="button" onClick={() => setMonth(entry.key)} aria-pressed={entry.key === month} title={`${entry.key} · Income ${formatCurrency(entry.income)} · Expenses ${formatCurrency(entry.expenses)}`} aria-label={`${entry.key}: income ${formatCurrency(entry.income)}, expenses ${formatCurrency(entry.expenses)}`} className="rounded-lg px-1 pb-2 pt-1 text-xs text-muted-foreground hover:bg-muted aria-pressed:bg-accent aria-pressed:text-foreground">
                    <span className="flex h-44 items-end justify-center gap-1 border-b border-border bg-[repeating-linear-gradient(to_top,transparent_0%,transparent_24%,var(--border)_25%,transparent_26%)]">
                      <i className="w-2/5 rounded-t bg-chart-2" style={{ height: `${entry.income / scale * 100}%` }} />
                      <i className="w-2/5 rounded-t bg-chart-1" style={{ height: `${entry.expenses / scale * 100}%` }} />
                    </span>
                    <span className="mt-2 block truncate">{entry.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground"><span><i className="mr-2 inline-block size-2 rounded-full bg-chart-2" />Income</span><span><i className="mr-2 inline-block size-2 rounded-full bg-chart-1" />Expenses</span></div>
          </SectionCard>
          <SectionCard>
            <h2 className="text-xl font-semibold">Spending by category</h2>
            {spending.length ? (
              <div className="mt-4 grid items-center gap-5 sm:grid-cols-[auto_1fr]">
                <div aria-hidden="true" className="mx-auto grid size-32 place-items-center rounded-full p-3" style={{ background: `conic-gradient(${segments.join(", ")})` }}>
                  <div className="grid size-full place-content-center rounded-full bg-card text-center"><span className="text-xs text-muted-foreground">Spent</span><strong className="text-sm">{formatCurrency(totals.expenses)}</strong></div>
                </div>
                <ul className="space-y-3">
                  {spending.map(({ category, amount, color }) => (
                    <li key={category}>
                      <div className="mb-1 flex flex-wrap justify-between gap-x-3 text-sm"><span><i className="mr-2 inline-block size-2 rounded-full" style={{ background: color }} />{category}</span><span>{formatCurrency(amount)} <small className="text-muted-foreground">{share.format(amount / totals.expenses)}</small></span></div>
                      <Progress aria-label={`${category} share of expenses`} value={Math.min(100, amount / totals.expenses * 100)} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : <p className="mt-4 rounded-lg bg-muted p-4 text-sm text-muted-foreground">No expenses recorded for this month.</p>}
          </SectionCard>
        </div>
        <SectionCard>
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-semibold">Largest expenses</h2><Link href="/transactions" className={buttonVariants({ variant: "outline", size: "sm" })}>View transactions <ArrowRight /></Link></div>
          {top.length ? <ul className="mt-3 divide-y divide-border">{top.map((entry) => <li key={entry.id} className="flex justify-between gap-3 py-3 text-sm"><span className="min-w-0 break-words">{entry.description}<small className="block text-muted-foreground">{entry.category} · {entry.date}</small></span><strong>{formatCurrency(entry.amount)}</strong></li>)}</ul> : <p className="mt-3 text-sm text-muted-foreground">Expenses will appear here after you record them.</p>}
        </SectionCard>
      </div>
    </AppShell>
  );
}
