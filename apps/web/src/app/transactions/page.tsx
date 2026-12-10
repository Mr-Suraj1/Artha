"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Pencil,
  Plus,
  Receipt,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { WorkspaceSkeleton } from "@/components/ui/workspace-skeleton";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ToastProvider, useToast } from "@/components/ui/toast";
import { formatCurrency, localDate } from "@/lib/utils";
import { categories, transactionTotals, useTransactions, useUpdateTransactions, type Category, type Transaction, type TransactionType } from "@/lib/transactions";

type SortOrder = "newest" | "oldest";
type TransactionForm = Omit<Transaction, "id" | "createdAt">;
type FormErrors = Partial<Record<keyof TransactionForm, string>>;

const emptyForm = (): TransactionForm => ({ type: "expense", amount: 0, description: "", category: "Other", date: localDate() });

export default function TransactionsPage() {
  return <Suspense fallback={<AppShell><WorkspaceSkeleton label="Loading transactions…" /></AppShell>}><ToastProvider><TransactionsEntry /></ToastProvider></Suspense>;
}

function TransactionsEntry() {
  const startCreating = useSearchParams().get("add") === "1";
  return <TransactionsContent key={String(startCreating)} startCreating={startCreating} />;
}

function TransactionsContent({ startCreating }: { startCreating: boolean }) {
  const transactions = useTransactions();
  const setTransactions = useUpdateTransactions();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | TransactionType>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | Category>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [modalOpen, setModalOpen] = useState(startCreating);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const { toast } = useToast();

  const { income, expenses } = transactionTotals(transactions);
  const query = search.trim().toLowerCase();
  const filteredTransactions = transactions
    .filter((transaction) => !query || transaction.description.toLowerCase().includes(query) || transaction.category.toLowerCase().includes(query))
    .filter((transaction) => typeFilter === "all" || transaction.type === typeFilter)
    .filter((transaction) => categoryFilter === "all" || transaction.category === categoryFilter)
    .slice()
    .sort((a, b) => {
      const difference = new Date(a.date).getTime() - new Date(b.date).getTime();
      return sortOrder === "newest" ? -difference : difference;
    });

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(transaction: Transaction) {
    setEditing(transaction);
    setModalOpen(true);
  }

  function closeDialog() {
    setModalOpen(false);
    if (startCreating) window.history.replaceState(null, "", "/transactions");
  }

  async function removeTransaction(transaction: Transaction) {
    try {
      await setTransactions((current) => current.filter((item) => item.id !== transaction.id));
      toast({
        title: "Transaction deleted",
        description: `${transaction.description} was removed.`,
        action: {
          label: "Undo",
          onClick: async () => {
            try {
              await setTransactions((current) => current.some((item) => item.id === transaction.id) ? current : [...current, transaction]);
              toast({ title: "Transaction restored", description: `${transaction.description} has been restored.` });
            } catch {
              toast({ title: "Could not restore transaction", description: "Check your connection and try again." });
            }
          },
        },
      });
    } catch {
      toast({ title: "Could not delete transaction", description: "Check your connection and try again." });
    }
  }

  return (
    <AppShell searchValue={search} onSearchChange={setSearch} searchPlaceholder="Search transactions...">
      <div className="mx-auto max-w-[1500px] p-5 md:p-8">
        <PageHeader
          eyebrow="Finance / Transactions"
          title="Transactions"
          description="Keep a clear record of the money moving through your life."
          actions={
            <Button type="button" variant="accent" onClick={openCreate}>
              <Plus className="h-4 w-4" /> Add transaction
            </Button>
          }
        />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <StatCard label="Total income" value={formatCurrency(income)} icon={ArrowDownLeft} />
          <StatCard label="Total expenses" value={formatCurrency(expenses)} icon={ArrowUpRight} tone="negative" />
          <StatCard label="Net balance" value={formatCurrency(income - expenses)} icon={Receipt} tone="neutral" />
        </div>

        <SectionCard className="mt-8 overflow-hidden p-0">
          <div className="border-b border-border p-5 md:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-success">Activity ledger</p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight">All transactions</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {filteredTransactions.length === 0
                    ? search || typeFilter !== "all" || categoryFilter !== "all" ? "No transactions match your search." : "Add your first income or expense to start tracking your money."
                    : `${filteredTransactions.length} ${filteredTransactions.length === 1 ? "transaction" : "transactions"} shown`}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="relative min-w-[220px] flex-1">
                  <span className="sr-only">Search transactions</span>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search transactions..." className="h-10 w-full bg-surface-elevated pl-9 pr-9" />
                  {search ? <button type="button" aria-label="Clear search" onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"><X className="h-3.5 w-3.5" /></button> : null}
                </label>
                <select aria-label="Filter by type" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value as "all" | TransactionType)} className="h-10 min-w-[120px] bg-surface-elevated">
                  <option value="all">All types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
                <select aria-label="Filter by category" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value as "all" | Category)} className="h-10 min-w-[130px] bg-surface-elevated">
                  <option value="all">All categories</option>
                  {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                </select>
                <select aria-label="Sort transactions by date" value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)} className="h-10 min-w-[130px] bg-surface-elevated">
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>
            </div>
          </div>

          {filteredTransactions.length > 0 ? (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left">
                  <thead className="border-b border-border bg-surface-elevated text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Description</th>
                      <th className="px-6 py-4 font-semibold">Category</th>
                      <th className="px-6 py-4 font-semibold">Type</th>
                      <th className="px-6 py-4 text-right font-semibold">Amount</th>
                      <th className="px-6 py-4 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((transaction) => <TransactionRow key={transaction.id} transaction={transaction} onEdit={openEdit} onDelete={removeTransaction} />)}
                  </tbody>
                </table>
              </div>
              <div className="divide-y divide-border md:hidden">
                {filteredTransactions.map((transaction) => <TransactionMobileRow key={transaction.id} transaction={transaction} onEdit={openEdit} onDelete={removeTransaction} />)}
              </div>
            </>
          ) : (
            <EmptyState hasFilters={Boolean(search || typeFilter !== "all" || categoryFilter !== "all")} onClear={() => { setSearch(""); setTypeFilter("all"); setCategoryFilter("all"); }} onAdd={openCreate} />
          )}
        </SectionCard>
      </div>
      {modalOpen ? <TransactionDialog initial={editing} onClose={closeDialog} onSave={async (form) => {
        if (editing) {
          await setTransactions((current) => current.map((transaction) => transaction.id === editing.id ? { ...transaction, ...form } : transaction));
          toast({ title: "Transaction updated", description: `${form.description} was updated successfully.` });
        } else {
          const transaction = { ...form, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
          await setTransactions((current) => [transaction, ...current]);
          toast({ title: "Transaction added", description: `${form.description} was added successfully.` });
        }
        closeDialog();
      }} /> : null}
    </AppShell>
  );
}

function TransactionRow({ transaction, onEdit, onDelete }: { transaction: Transaction; onEdit: (transaction: Transaction) => void; onDelete: (transaction: Transaction) => void }) {
  return <tr className="border-b border-border last:border-0 hover:bg-muted/30">
    <td className="px-6 py-5 text-sm text-muted-foreground">{formatDate(transaction.date)}</td>
    <td className="px-6 py-5"><p className="font-semibold">{transaction.description}</p></td>
    <td className="px-6 py-5 text-sm text-muted-foreground">{transaction.category}</td>
    <td className="px-6 py-5"><TypeLabel type={transaction.type} /></td>
    <td className={`px-6 py-5 text-right font-semibold ${transaction.type === "income" ? "text-income" : "text-expense"}`}>{transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount)}</td>
    <td className="px-6 py-5"><Actions transaction={transaction} onEdit={onEdit} onDelete={onDelete} /></td>
  </tr>;
}

function TransactionMobileRow({ transaction, onEdit, onDelete }: { transaction: Transaction; onEdit: (transaction: Transaction) => void; onDelete: (transaction: Transaction) => void }) {
  return <article className="flex items-start justify-between gap-4 p-5">
    <div className="min-w-0"><div className="flex items-center gap-2"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface-elevated"><Receipt className="h-4 w-4 text-success" /></span><p className="truncate font-semibold">{transaction.description}</p></div><p className="mt-3 text-xs text-muted-foreground">{formatDate(transaction.date)} · {transaction.category}</p><div className="mt-3"><TypeLabel type={transaction.type} /></div></div>
    <div className="flex shrink-0 flex-col items-end gap-3"><span className={`font-semibold ${transaction.type === "income" ? "text-income" : "text-expense"}`}>{transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount)}</span><Actions transaction={transaction} onEdit={onEdit} onDelete={onDelete} /></div>
  </article>;
}

function TypeLabel({ type }: { type: TransactionType }) {
  return <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${type === "income" ? "text-income" : "text-expense"}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{type === "income" ? "Income" : "Expense"}</span>;
}

function Actions({ transaction, onEdit, onDelete }: { transaction: Transaction; onEdit: (transaction: Transaction) => void; onDelete: (transaction: Transaction) => void }) {
  return <div className="flex justify-end gap-1">
    <button type="button" aria-label={`Edit ${transaction.description}`} onClick={() => onEdit(transaction)} className="rounded-[8px] p-2 text-muted-foreground hover:bg-muted hover:text-foreground"><Pencil className="h-4 w-4" /></button>
    <AlertDialog>
      <AlertDialogTrigger render={<button type="button" aria-label="Delete transaction" className="rounded-[8px] p-2 text-muted-foreground hover:bg-destructive/10 hover:text-expense" />}>
        <Trash2 className="h-4 w-4" />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete transaction?</AlertDialogTitle>
          <AlertDialogDescription>This transaction will be removed from your current list. You can undo this action immediately after deleting.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => onDelete(transaction)}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>;
}

function EmptyState({ hasFilters, onClear, onAdd }: { hasFilters: boolean; onClear: () => void; onAdd: () => void }) {
  return <div className="flex min-h-[330px] flex-col items-center justify-center px-6 py-16 text-center">
    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface-elevated text-success"><Receipt className="h-5 w-5" /></span>
    <h3 className="mt-5 text-lg font-semibold">{hasFilters ? "No transactions match your search." : "No transactions yet"}</h3>
    <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{hasFilters ? "Try clearing a filter or searching for something else." : "Add your first income or expense to start tracking your money."}</p>
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      {hasFilters ? <button type="button" onClick={onClear} className="inline-flex h-10 items-center rounded-[10px] border border-border bg-card px-4 text-sm font-medium hover:bg-muted">Clear filters</button> : null}
      <button type="button" onClick={onAdd} className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"><Plus className="h-4 w-4" />Add transaction</button>
    </div>
  </div>;
}

function TransactionDialog({ initial, onClose, onSave }: { initial: Transaction | null; onClose: () => void; onSave: (form: TransactionForm) => Promise<void> }) {
  const [form, setForm] = useState<TransactionForm>(initial ? { type: initial.type, amount: initial.amount, description: initial.description, category: initial.category, date: initial.date } : emptyForm());
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const firstInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    firstInput.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function update<K extends keyof TransactionForm>(key: K, value: TransactionForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!form.amount || form.amount <= 0) nextErrors.amount = "Enter an amount greater than 0.";
    if (!form.description.trim()) nextErrors.description = "Enter a description.";
    if (!form.category) nextErrors.category = "Choose a category.";
    if (!form.date) nextErrors.date = "Choose a date.";
    if (Object.keys(nextErrors).length > 0) { setErrors(nextErrors); return; }
    if (saving) return;
    setSaving(true);
    setSaveError("");
    try {
      await onSave({ ...form, description: form.description.trim(), amount: Number(form.amount) });
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Could not save the transaction.");
    } finally {
      setSaving(false);
    }
  }

  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-background/80 p-0 sm:items-center sm:p-5" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div role="dialog" aria-modal="true" aria-labelledby="transaction-dialog-title" className="max-h-[95vh] w-full overflow-y-auto rounded-t-[18px] border border-border bg-surface p-5 sm:max-w-lg sm:rounded-[18px] sm:p-7">
      <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-success">{initial ? "Edit entry" : "New entry"}</p><h2 id="transaction-dialog-title" className="font-display mt-2 text-2xl font-bold">{initial ? "Edit transaction" : "Add transaction"}</h2></div><button type="button" aria-label="Close dialog" onClick={onClose} className="rounded-[8px] p-2 text-muted-foreground hover:bg-muted hover:text-foreground"><X className="h-4 w-4" /></button></div>
      <form onSubmit={submit} className="mt-7 space-y-5">
        <fieldset><legend className="mb-2 text-sm font-medium">Transaction type</legend><div className="grid grid-cols-2 gap-2">{(["expense", "income"] as const).map((type) => <button key={type} type="button" onClick={() => update("type", type)} className={`inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border text-sm font-semibold ${form.type === type ? type === "income" ? "border-income/50 bg-income/10 text-income" : "border-expense/50 bg-expense/10 text-expense" : "border-border bg-surface-elevated text-muted-foreground hover:text-foreground"}`}>{type === "income" ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}{type === "income" ? "Income" : "Expense"}{form.type === type ? <Check className="h-3.5 w-3.5" /> : null}</button>)}</div></fieldset>
        <label className="block space-y-2"><span className="text-sm font-medium">Amount</span><div className="relative"><span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">₹</span><input ref={firstInput} required min="0.01" step="0.01" type="number" value={form.amount || ""} onChange={(event) => update("amount", Number(event.target.value))} placeholder="0" className="h-12 w-full bg-surface-elevated pl-8" /></div>{errors.amount ? <ErrorText message={errors.amount} /> : null}</label>
        <label className="block space-y-2"><span className="text-sm font-medium">Description</span><input required maxLength={1000} type="text" value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="What was this for?" className="h-12 w-full bg-surface-elevated" />{errors.description ? <ErrorText message={errors.description} /> : null}</label>
        <label className="block space-y-2"><span className="text-sm font-medium">Category</span><select aria-label="Category" required value={form.category} onChange={(event) => update("category", event.target.value as Category)} className="h-12 w-full bg-surface-elevated">{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select>{errors.category ? <ErrorText message={errors.category} /> : null}</label>
        <label className="block space-y-2"><span className="text-sm font-medium">Date</span><div className="relative"><CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input required type="date" value={form.date} onChange={(event) => update("date", event.target.value)} className="h-12 w-full bg-surface-elevated pl-10" /></div>{errors.date ? <ErrorText message={errors.date} /> : null}</label>
        {saveError && <ErrorText message={saveError} />}
        <div className="flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-end"><button type="button" onClick={onClose} className="inline-flex h-10 items-center justify-center rounded-[10px] border border-border bg-card px-4 text-sm font-medium hover:bg-muted">Cancel</button><button type="submit" disabled={saving} className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">{initial ? "Save changes" : "Add transaction"}</button></div>
      </form>
    </div>
  </div>;
}

function ErrorText({ message }: { message: string }) {
  return <span role="alert" className="block text-xs text-expense">{message}</span>;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${value}T00:00:00`));
}
