"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Target } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { WorkspaceSkeleton } from "@/components/ui/workspace-skeleton";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/button";
import { useUpdateGoals, useGoals, type SavingsGoal } from "@/lib/plans";
import { formatCurrency } from "@/lib/utils";

export default function SavingsGoalsPage() {
  return <Suspense fallback={<AppShell><WorkspaceSkeleton label="Loading savings goals…" /></AppShell>}><GoalsEntry /></Suspense>;
}

function GoalsEntry() {
  const startCreating = useSearchParams().get("add") === "1";
  return <SavingsGoalsContent key={String(startCreating)} startCreating={startCreating} />;
}

function SavingsGoalsContent({ startCreating }: { startCreating: boolean }) {
  const goals = useGoals();
  const updateGoals = useUpdateGoals();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<{ mode: "create" } | { mode: "edit" | "contribute"; goal: SavingsGoal } | null>(startCreating ? { mode: "create" } : null);
  const goal = form && "goal" in form ? form.goal : undefined;
  const saved = goals.reduce((sum, item) => sum + Math.round(item.saved * 100), 0) / 100;
  const target = goals.reduce((sum, item) => sum + Math.round(item.target * 100), 0) / 100;

  function closeForm() {
    setForm(null);
    if (startCreating) window.history.replaceState(null, "", "/savings-goals");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form || saving) return;
    const fields = new FormData(event.currentTarget);
    const amount = Number(fields.get("amount"));
    if (!Number.isFinite(amount) || amount <= 0) return;
    const name = String(fields.get("name") ?? "").trim();
    const deadline = String(fields.get("deadline") ?? "");
    if (form.mode !== "contribute" && (!name || !deadline)) return;
    setSaving(true);
    setError("");
    try {
      if (form.mode === "contribute") {
        await updateGoals((current) => current.map((item) => item.id === form.goal.id ? {
          ...item, saved: (Math.round(item.saved * 100) + Math.round(amount * 100)) / 100,
        } : item));
      } else if (form.mode === "edit") {
        await updateGoals((current) => current.map((item) => item.id === form.goal.id ? { ...item, name, target: amount, deadline } : item));
      } else {
        const goal = { id: crypto.randomUUID(), name, target: amount, deadline, saved: 0 };
        await updateGoals((current) => [...current, goal]);
      }
      closeForm();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not save the goal.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] p-5 md:p-8">
        <PageHeader eyebrow="Finance / Savings Goals" title="Savings Goals" description="Set targets and record your contributions." actions={<Button onClick={() => setForm({ mode: "create" })}>Create Goal</Button>} />
        {form && (
          <SectionCard className="mt-6">
            <h2 className="mb-4 font-semibold">{form.mode === "contribute" ? `Add money to ${goal?.name}` : form.mode === "edit" ? "Edit savings goal" : "New savings goal"}</h2>
            <form key={`${form.mode}-${goal?.id}`} onSubmit={save} className="flex flex-wrap items-end gap-4">
              {form.mode !== "contribute" && <>
                <label className="grid gap-2 text-sm">Goal name<input required name="name" maxLength={100} defaultValue={goal?.name} /></label>
                <label className="grid gap-2 text-sm">Target date<input required name="deadline" type="date" defaultValue={goal?.deadline} /></label>
              </>}
              <label className="grid gap-2 text-sm">{form.mode === "contribute" ? "Contribution (₹)" : "Target amount (₹)"}
                <input required name="amount" type="number" min="0.01" step="0.01" defaultValue={form.mode === "edit" ? goal?.target : undefined} />
              </label>
              <Button type="submit" disabled={saving}>{form.mode === "contribute" ? "Record Contribution" : "Save Goal"}</Button>
              <Button type="button" variant="outline" onClick={closeForm}>Cancel</Button>
            </form>
            {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
          </SectionCard>
        )}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <StatCard label="Total goals" value={String(goals.length)} icon={Target} />
          <StatCard label="Total saved" value={formatCurrency(saved)} icon={Target} />
          <StatCard label="Target amount" value={formatCurrency(target)} icon={Target} />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {goals.map((item) => (
            <SectionCard key={item.id}>
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">Target date {item.deadline}</p>
              <p className="mt-4 text-sm">{formatCurrency(item.saved)} of {formatCurrency(item.target)} saved</p>
              <Progress className="mt-3 [&_[data-slot=progress-track]]:h-2" aria-label={`${item.name} savings progress`} value={Math.min(item.saved, item.target)} max={item.target} />
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => setForm({ mode: "edit", goal: item })}>Edit {item.name}</Button>
                <Button onClick={() => setForm({ mode: "contribute", goal: item })}>Add Money</Button>
              </div>
            </SectionCard>
          ))}
          {!goals.length && <p className="text-sm text-muted-foreground">Create a goal to start tracking your savings.</p>}
        </div>
      </div>
    </AppShell>
  );
}
