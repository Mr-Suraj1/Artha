"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUp, Bot, CircleCheck, MessageSquare, PencilLine, Plus, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button, buttonVariants } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group";
import { Message, MessageAvatar, MessageContent, MessageGroup } from "@/components/ui/message";
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller";
import { proposeBudgetChange, type BudgetChange } from "@/lib/budget-command";
import { createWorkspaceCollection } from "@/lib/workspace-collection";
import { useUpdateBudgets, useBudgets, useGoals } from "@/lib/plans";
import { categories, transactionTotals, useTransactions } from "@/lib/transactions";
import { formatCurrency, localDate } from "@/lib/utils";

const suggestions = [
  "Check my budgets", "Review my top expenses",
  "Check my goal progress", "Update Food budget to ₹2,000",
];

type ActionResult = { text: string; month?: string };
type Turn = { id: string; prompt: string; reply: string; change?: BudgetChange; result?: ActionResult };
type Conversation = { id: string; title: string; turns: Turn[] };
const { useRecords: useConversations, useUpdate: useUpdateConversations } =
  createWorkspaceCollection<Conversation>("conversations", "artha.conversations.v1");

export default function AIAssistantPage() {
  const [message, setMessage] = useState("");
  const [selection, setSelection] = useState<string | null>();
  const [error, setError] = useState("");
  const composer = useRef<HTMLTextAreaElement>(null);
  const conversations = useConversations();
  const updateConversations = useUpdateConversations();
  const updateBudgets = useUpdateBudgets();
  const [sending, setSending] = useState(false);
  const [applying, setApplying] = useState(false);
  const active = selection === undefined ? conversations[0] : conversations.find((chat) => chat.id === selection);
  const transactions = useTransactions();
  const budgets = useBudgets();
  const goals = useGoals();
  function answer(prompt: string) {
    const query = prompt.toLowerCase();
    const month = localDate().slice(0, 7);
    const current = transactions.filter((item) => item.date.startsWith(month));
    const { income, expenses, balance } = transactionTotals(current);

    if (/goal|target/.test(query)) {
      if (!goals.length) return "Create a savings goal and record contributions to see its progress here.";
      return goals.map((goal) =>
        `${goal.name}: ${formatCurrency(goal.saved)} saved of ${formatCurrency(goal.target)} (${Math.round(goal.saved / goal.target * 100)}%).`
      ).join("\n");
    }

    if (/budget|limit/.test(query)) {
      const monthlyBudgets = budgets.filter((budget) => budget.month === month);
      if (!monthlyBudgets.length) return "You have no budgets for this month. Add a category limit on the Budgets page to track it here.";
      return monthlyBudgets.map((budget) => {
        const spent = transactionTotals(current.filter((item) => item.category === budget.category)).expenses;
        return `${budget.category}: ${formatCurrency(spent)} spent of your ${formatCurrency(budget.limit)} limit.`;
      }).join("\n");
    }

    if (/savings|income|balance/.test(query)) {
      if (!income) return "Record income for this month to calculate your savings rate.";
      const rate = new Intl.NumberFormat("en-IN", { style: "percent", maximumFractionDigits: 1 }).format(balance / income);
      return `Your recorded savings rate this month is ${rate}. Income is ${formatCurrency(income)}, expenses are ${formatCurrency(expenses)}, and the difference is ${formatCurrency(balance)}.`;
    }

    const category = categories.find((name) => new RegExp(`\\b${name}\\b`, "i").test(query));
    if (category) {
      const spent = transactionTotals(current.filter((item) => item.category === category)).expenses;
      return `You recorded ${formatCurrency(spent)} in ${category.toLowerCase()} expenses this month.`;
    }

    if (/expense|spend|spent/.test(query)) {
      if (!expenses) return "You have no recorded expenses for this month.";
      const top = current.filter((item) => item.type === "expense").sort((a, b) => b.amount - a.amount).slice(0, 3);
      return [`You recorded ${formatCurrency(expenses)} in expenses this month. Your largest entries were:`, ...top.map((item) =>
        `${item.description}: ${formatCurrency(item.amount)}`)].join("\n");
    }
    return "I can summarize your recorded savings rate, monthly spending, budget usage, and goal progress. Try a suggested question.";
  }


  function selectChat(id: string | null) {
    setSelection(id);
    setMessage("");
    setError("");
    composer.current?.focus();
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = message.trim();
    if (!prompt || sending || applying) return;
    const proposal = proposeBudgetChange(prompt, budgets, localDate().slice(0, 7));
    const turn: Turn = { id: crypto.randomUUID(), prompt, reply: proposal?.reply ?? answer(prompt), change: proposal?.change };
    const id = active?.id ?? crypto.randomUUID();
    setSending(true);
    try {
      await updateConversations((current) => {
        const existing = current.find((chat) => chat.id === id);
        const chat = existing ? { ...existing, turns: [...existing.turns, turn] } :
          { id, title: prompt.replace(/\s+/g, " ").slice(0, 80), turns: [turn] };
        return [chat, ...current.filter((item) => item.id !== id)];
      });
      setSelection(id);
      setMessage("");
      setError("");
    } catch {
      setError("This message could not be saved. Try again.");
    } finally { setSending(false); }
  }

  async function resolveChange(turn: Turn, apply: boolean) {
    if (!turn.change || turn.result || !active || applying || sending) return;
    setApplying(true);
    const { budget, limit } = turn.change;
    let result: ActionResult = { text: "Budget change cancelled." };
    if (apply) {
      let saved = false;
      try {
        await updateBudgets((current) => {
          saved = false;
          if (!current.some((item) => item.month === budget.month && item.category === budget.category && item.limit === budget.limit)) return current;
          return current.map((item) => {
            if (item.month !== budget.month || item.category !== budget.category || item.limit !== budget.limit) return item;
            saved = true;
            return { ...item, limit };
          });
        });
        result = saved
          ? { text: `${budget.category} budget updated to ${formatCurrency(limit)} for ${budget.month}.`, month: budget.month }
          : { text: "That budget changed since the preview. Ask again for an updated preview." };
      } catch {
        setError("The budget could not be saved. Try again.");
        setApplying(false);
        return;
      }
    }
    try {
      await updateConversations((current) => current.map((chat) => chat.id === active.id
        ? { ...chat, turns: chat.turns.map((item) => item.id === turn.id && !item.result ? { ...item, result } : item) }
        : chat));
      setError("");
    } catch {
      setError(`${result.text} The conversation history could not be updated.`);
    } finally { setApplying(false); }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 sm:py-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary"><Sparkles className="size-5" /></span>
            <div><h1 className="text-xl font-semibold sm:text-2xl">Finance Assistant</h1><p className="text-xs text-muted-foreground sm:text-sm">Explore your finances and update budgets.</p></div>
          </div>
          <Button variant="outline" size="sm" disabled={sending || applying} onClick={() => selectChat(null)}><Plus /> New conversation</Button>
        </div>
        <div className="grid min-w-0 gap-3 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside aria-label="Conversation history" className="min-w-0 rounded-2xl border border-border bg-card p-3">
            <h2 className="mb-2 px-2 text-sm font-semibold">Conversations</h2>
            {conversations.length ? (
              <div className="flex max-h-[calc(100dvh-13rem)] gap-1 overflow-auto lg:flex-col">
                {conversations.map((chat) => (
                  <Button key={chat.id} title={chat.title} variant={active?.id === chat.id ? "secondary" : "ghost"} size="sm" className="max-w-48 shrink-0 justify-start lg:max-w-full" disabled={sending || applying} aria-pressed={active?.id === chat.id} onClick={() => selectChat(chat.id)}>
                    <MessageSquare /><span className="truncate">{chat.title}</span>
                  </Button>
                ))}
              </div>
            ) : <p className="px-2 pb-1 text-xs leading-5 text-muted-foreground">Your conversations will appear here.</p>}
          </aside>
          <section aria-label="Assistant conversation" className="flex h-[max(25rem,calc(100dvh-15rem))] min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card lg:h-[max(28rem,calc(100dvh-11rem))]">
            {active ? (
              <MessageScrollerProvider key={active.id} autoScroll>
                <MessageScroller className="min-h-0 flex-1">
                  <MessageScrollerViewport aria-label="Conversation messages" tabIndex={0}>
                    <MessageScrollerContent role="log" aria-live="polite" className="mx-auto max-w-3xl px-3 py-5 sm:px-6">
                      {active.turns.map((turn) => (
                        <MessageScrollerItem key={turn.id} messageId={turn.id} scrollAnchor>
                          <MessageGroup className="gap-4">
                            <Message align="end" aria-label="Your message"><MessageContent><Bubble align="end" variant="muted"><BubbleContent className="whitespace-pre-wrap">{turn.prompt}</BubbleContent></Bubble></MessageContent></Message>
                            <Message aria-label="Assistant reply">
                              <MessageAvatar className="size-8 self-start bg-accent text-primary"><Bot className="size-4" /></MessageAvatar>
                              <MessageContent>
                                <Bubble variant="outline"><BubbleContent className="whitespace-pre-wrap">{turn.reply}</BubbleContent></Bubble>
                                {turn.change && !turn.result && (
                                  <Alert className="max-w-lg border-primary/35 bg-accent">
                                    <PencilLine /><AlertTitle>Review budget change</AlertTitle>
                                    <AlertDescription>
                                      <p>{turn.change.budget.category} · {turn.change.budget.month} · {formatCurrency(turn.change.budget.limit)} → {formatCurrency(turn.change.limit)}</p>
                                      <div className="mt-3 flex flex-wrap gap-2">
                                        <Button size="sm" disabled={applying || sending} onClick={() => resolveChange(turn, true)}>Apply change</Button>
                                        <Button size="sm" variant="outline" disabled={applying || sending} onClick={() => resolveChange(turn, false)}>Cancel</Button>
                                      </div>
                                    </AlertDescription>
                                  </Alert>
                                )}
                                {turn.result && <Alert className="max-w-lg">{turn.result.month && <CircleCheck className="text-success" />}<AlertTitle>{turn.result.text}</AlertTitle>{turn.result.month && <AlertDescription><Link href={`/budgets?month=${turn.result.month}`} className={buttonVariants({ variant: "link", size: "sm" })}>View budgets</Link></AlertDescription>}</Alert>}
                              </MessageContent>
                            </Message>
                          </MessageGroup>
                        </MessageScrollerItem>
                      ))}
                    </MessageScrollerContent>
                  </MessageScrollerViewport>
                  <MessageScrollerButton />
                </MessageScroller>
              </MessageScrollerProvider>
            ) : (
              <div className="grid min-h-0 flex-1 place-items-center overflow-auto p-4">
                <div className="w-full max-w-lg text-center">
                  <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-accent text-primary"><Bot className="size-6" /></span>
                  <h2 className="mt-3 text-xl font-semibold">What would you like to check?</h2>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {suggestions.map((prompt) => <Button key={prompt} variant="outline" size="sm" className="h-auto min-h-8 whitespace-normal py-1.5" onClick={() => { setMessage(prompt); composer.current?.focus(); }}>{prompt}</Button>)}
                  </div>
                </div>
              </div>
            )}
            <form onSubmit={send} className="shrink-0 border-t border-border bg-card px-3 py-3 sm:px-5">
              <div className="mx-auto max-w-3xl space-y-2">
                {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
                <InputGroup className="items-end rounded-xl bg-background">
                  <InputGroupTextarea ref={composer} rows={2} className="max-h-32 min-h-12 resize-none py-2.5" aria-label="Ask about your finances" placeholder="Ask about your finances…" value={message} maxLength={500} onChange={(event) => setMessage(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                        event.preventDefault();
                        event.currentTarget.form?.requestSubmit();
                      }
                    }} />
                  <InputGroupAddon align="inline-end" className="pb-2"><InputGroupButton variant="default" size="icon-sm" type="submit" aria-label="Send message" disabled={!message.trim() || sending || applying}><ArrowUp /></InputGroupButton></InputGroupAddon>
                </InputGroup>
              </div>
            </form>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
