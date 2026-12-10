"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { WorkspaceSkeleton } from "@/components/ui/workspace-skeleton";
import { Wallet } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/button";
import { categories, transactionTotals, useTransactions, type Category } from "@/lib/transactions";
import { useUpdateBudgets, useBudgets } from "@/lib/plans";
import { formatCurrency, localDate } from "@/lib/utils";

export default function BudgetsPage() {
  return <Suspense fallback={<AppShell><WorkspaceSkeleton label="Loading budgets" /></AppShell>}><BudgetsEntry /></Suspense>;
}

function BudgetsEntry() {
  const requested = useSearchParams().get("month") ?? "";
  const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(requested) ? requested : localDate().slice(0, 7);
  return <BudgetWorkspace key={month} initialMonth={month} />;
}

function BudgetWorkspace({ initialMonth }: { initialMonth: string }) {
  const [month, setMonth] = useState(initialMonth);
  const [category, setCategory] = useState<Category>("Food");
  const [limit, setLimit] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const updateBudgets = useUpdateBudgets();
  const budgets = useBudgets().filter((budget) => budget.month === month);
  const transactions = useTransactions().filter((transaction) => transaction.date.startsWith(month));
  const rows = budgets.map((budget) => ({
    ...budget,
    spent: transactionTotals(transactions.filter((transaction) => transaction.category === budget.category)).expenses,
  }));
  const total = rows.reduce((sum, budget) => sum + budget.limit, 0);
  const spent = rows.reduce((sum, budget) => sum + budget.spent, 0);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = Number(limit);
    if (saving || !Number.isFinite(amount) || amount <= 0) return;
    setSaving(true);
    setError("");
    try {
      await updateBudgets((current) => [
        ...current.filter((budget) => budget.month !== month || budget.category !== category),
        { month, category, limit: amount },
      ]);
      setEditing(false);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not save the budget.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] p-5 md:p-8">
        <PageHeader eyebrow="Finance / Budgets" title="Budgets" description="Set monthly limits and track categorized expenses." actions={
          <div className="flex flex-wrap gap-2">
            <input aria-label="Budget month" type="month" value={month} onChange={(event) => {
              if (event.target.value) {
                setMonth(event.target.value);
                setEditing(false);
              }
            }} />
            <Button onClick={() => { setLimit(""); setEditing(true); }}>Create Budget</Button>
          </div>
        } />
        {editing && (
          <SectionCard className="mt-6">
            <form onSubmit={save} className="flex flex-wrap items-end gap-4">
              <label className="grid gap-2 text-sm">Category
                <select value={category} onChange={(event) => {
                  const value = event.target.value as Category;
                  setCategory(value);
                  setLimit(String(budgets.find((budget) => budget.category === value)?.limit ?? ""));
                }}>
                  {categories.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="grid gap-2 text-sm">Monthly limit (₹)
                <input required type="number" min="0.01" step="0.01" value={limit} onChange={(event) => setLimit(event.target.value)} />
              </label>
              <Button type="submit" disabled={saving}>Save Budget</Button>
              <Button type="button" variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
            </form>
            {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
          </SectionCard>
        )}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <StatCard label="Total budget" value={formatCurrency(total)} icon={Wallet} tone="neutral" />
          <StatCard label="Budgeted spending" value={formatCurrency(spent)} icon={Wallet} />
          <StatCard label="Remaining" value={formatCurrency(total - spent)} icon={Wallet} />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((budget) => (
            <SectionCard key={budget.category}>
              <h2 className="text-lg font-semibold">{budget.category}</h2>
              <p className="mt-3 text-sm">{formatCurrency(budget.spent)} of {formatCurrency(budget.limit)} spent</p>
              <Progress className="mt-3 [&_[data-slot=progress-track]]:h-2" aria-label={`${budget.category} budget used`} value={Math.min(budget.spent, budget.limit)} max={budget.limit} />
              <p className="mt-2 text-sm text-muted-foreground">{budget.spent > budget.limit ? `${formatCurrency(budget.spent - budget.limit)} over budget` : `${formatCurrency(budget.limit - budget.spent)} left`}</p>
              <Button className="mt-4" variant="outline" onClick={() => {
                setCategory(budget.category);
                setLimit(String(budget.limit));
                setEditing(true);
              }}>Edit {budget.category} budget</Button>
            </SectionCard>
          ))}
          {!rows.length && <p className="text-sm text-muted-foreground">No category budgets for this month.</p>}
        </div>
      </div>
    </AppShell>
  );
}
