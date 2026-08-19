"use client";

import { useState } from "react";

type Budget = {
  name: string;
  icon: string;
  spent: number;
  limit: number;
  color: string;
  status: "Healthy" | "Watch";
};

const budgets: Budget[] = [
  {
    name: "Food",
    icon: "♨",
    spent: 4800,
    limit: 6000,
    color: "orange",
    status: "Watch",
  },
  {
    name: "Travel",
    icon: "✈",
    spent: 2100,
    limit: 3000,
    color: "blue",
    status: "Healthy",
  },
  {
    name: "Shopping",
    icon: "□",
    spent: 3200,
    limit: 4000,
    color: "purple",
    status: "Healthy",
  },
  {
    name: "Entertainment",
    icon: "♪",
    spent: 1400,
    limit: 2000,
    color: "pink",
    status: "Healthy",
  },
  {
    name: "Bills",
    icon: "▤",
    spent: 2800,
    limit: 3500,
    color: "green",
    status: "Healthy",
  },
  {
    name: "Health",
    icon: "＋",
    spent: 900,
    limit: 2000,
    color: "teal",
    status: "Healthy",
  },
];

const navItems = [
  { name: "Dashboard", icon: "▦", href: "/dashboard" },
  { name: "Transactions", icon: "▣", href: "/transactions" },
  { name: "Budgets", icon: "▱", href: "/budgets" },
  { name: "Savings Goals", icon: "◎", href: "/savings-goals" },
  { name: "Analytics", icon: "↗", href: "/analytics" },
];

export default function BudgetsPage() {
  const [month, setMonth] = useState("August 2026");

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const remaining = totalBudget - totalSpent;
  const percentage = Math.round((totalSpent / totalBudget) * 100);

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#071126]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-[258px] border-r border-[#e3e9e7] bg-white lg:block">
        <div className="border-b border-[#edf1ef] px-6 py-6">
          <div className="text-[21px] font-bold tracking-[-0.03em]">
            ARTHA
          </div>
          <div className="mt-0.5 text-[11px] tracking-[0.08em] text-[#80909b]">
            FINANCIAL INTELLIGENCE
          </div>
        </div>

        <div className="px-4 py-7">
          <p className="mb-3 px-3 text-[11px] font-semibold tracking-[0.08em] text-[#91a09d]">
            OVERVIEW
          </p>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = item.name === "Budgets";

              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] transition ${
                    active
                      ? "bg-[#eaf9ef] font-medium text-[#008c3a]"
                      : "text-[#53667b] hover:bg-[#f5f8f6]"
                  }`}
                >
                  <span className="w-5 text-center text-[18px]">
                    {item.icon}
                  </span>
                  {item.name}
                </a>
              );
            })}
          </nav>

          <p className="mb-3 mt-9 px-3 text-[11px] font-semibold tracking-[0.08em] text-[#91a09d]">
            INTELLIGENCE
          </p>

          <a
            href="/ai-assistant"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] text-[#53667b] transition hover:bg-[#f5f8f6]"
          >
            <span className="w-5 text-center text-[18px] text-[#00a844]">
              ✣
            </span>
            AI Assistant
            <span className="ml-auto h-2 w-2 rounded-full bg-[#00b84d]" />
          </a>
        </div>

        <div className="absolute bottom-7 left-4 right-4">
          <a
            href="/settings"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] text-[#53667b] hover:bg-[#f5f8f6]"
          >
            <span className="text-[18px]">⚙</span>
            Settings
          </a>
        </div>
      </aside>

      {/* Main */}
      <main className="lg:ml-[258px]">
        {/* Header */}
        <header className="sticky top-0 z-10 flex h-[84px] items-center justify-between border-b border-[#e3e9e7] bg-white/95 px-6 backdrop-blur md:px-8">
          <div className="relative w-full max-w-[330px]">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9aa6]">
              ⌕
            </span>

            <input
              placeholder="Search..."
              className="h-11 w-full rounded-xl border border-[#dce5e1] bg-[#f8faf9] pl-11 pr-4 text-[13px] outline-none transition placeholder:text-[#9aa8b2] focus:border-[#00a844] focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-5">
            <button className="relative text-[#526579]">
              ♧
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#00b84d]" />
            </button>

            <button className="text-[#526579]">▣</button>

            <div className="h-7 w-px bg-[#e2e8e5]" />

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dff8e7] text-[13px] font-semibold text-[#008c3a]">
                SR
              </div>

              <div className="hidden sm:block">
                <div className="text-[13px] font-semibold">Suraj</div>
                <div className="text-[10px] text-[#8a9aa5]">Personal</div>
              </div>

              <span className="text-xs text-[#8a9aa5]">⌄</span>
            </div>
          </div>
        </header>

        <section className="px-6 py-8 md:px-8 lg:px-10">
          {/* Heading */}
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] text-[#81919b]">
                Finance / Budgets
              </div>

              <h1 className="text-[34px] font-semibold tracking-[-0.035em] md:text-[40px]">
                Budgets
              </h1>

              <p className="mt-2 text-[14px] text-[#71828d]">
                Set spending limits and stay on track.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() =>
                  setMonth(
                    month === "August 2026" ? "September 2026" : "August 2026",
                  )
                }
                className="flex h-11 items-center gap-3 rounded-xl border border-[#dfe6e3] bg-white px-4 text-[12px] text-[#53667b]"
              >
                <span>‹</span>
                {month}
                <span>›</span>
              </button>

              <button className="flex h-11 items-center gap-2 rounded-xl bg-[#071126] px-5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#111d35]">
                <span className="text-[18px]">+</span>
                Create Budget
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <SummaryCard
              label="TOTAL BUDGET"
              value={`₹${totalBudget.toLocaleString("en-IN")}`}
              icon="▣"
              iconClass="bg-[#edf3f0] text-[#526d65]"
            />

            <SummaryCard
              label="SPENT"
              value={`₹${totalSpent.toLocaleString("en-IN")}`}
              icon="↗"
              iconClass="bg-[#eaf9ef] text-[#008c3a]"
              percentage={percentage}
            />

            <SummaryCard
              label="REMAINING"
              value={`₹${remaining.toLocaleString("en-IN")}`}
              icon="◈"
              iconClass="bg-[#eaf9ef] text-[#00a844]"
            />
          </div>

          {/* AI insights */}
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#dfe9e4] bg-[#f0fbf4] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00a844] text-white">
                  ✣
                </div>

                <div>
                  <div className="text-[15px] font-semibold">
                    You&apos;re on track
                  </div>

                  <p className="mt-1 text-[12px] leading-5 text-[#657a70]">
                    Based on your current spending rate, you&apos;re likely to
                    stay within your monthly budget.
                  </p>

                  <button className="mt-3 text-[11px] font-semibold text-[#008c3a]">
                    View AI insights →
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#f0dede] bg-[#fff7f6] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ffe9e7] text-[#e04c45]">
                  !
                </div>

                <div>
                  <div className="text-[15px] font-semibold">
                    Watch Food Spending
                  </div>

                  <p className="mt-1 text-[12px] leading-5 text-[#8b6d6a]">
                    Food spending is increasing faster than expected. AI
                    recommends lowering your food budget by approximately ₹900.
                  </p>

                  <button className="mt-3 text-[11px] font-semibold text-[#c84b43]">
                    Review recommendation →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Category budgets */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-[18px] font-semibold">
                  Category Budgets
                </h2>
                <p className="mt-1 text-[12px] text-[#84939d]">
                  Monitor your spending across categories.
                </p>
              </div>

              <button className="text-[18px] text-[#7c8b94]">···</button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {budgets.map((budget) => (
                <BudgetCard key={budget.name} budget={budget} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  icon,
  iconClass,
  percentage,
}: {
  label: string;
  value: string;
  icon: string;
  iconClass: string;
  percentage?: number;
}) {
  return (
    <div className="rounded-2xl border border-[#e0e7e4] bg-white p-5 shadow-[0_2px_12px_rgba(20,40,30,0.02)]">
      <div className="flex items-start justify-between">
        <span className="text-[10px] font-semibold tracking-[0.08em] text-[#81919b]">
          {label}
        </span>

        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl text-[16px] ${iconClass}`}
        >
          {icon}
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div className="text-[26px] font-semibold tracking-[-0.03em]">
          {value}
        </div>

        {percentage !== undefined && (
          <span className="mb-1 text-[11px] font-semibold text-[#008c3a]">
            {percentage}% used
          </span>
        )}
      </div>
    </div>
  );
}

function BudgetCard({ budget }: { budget: Budget }) {
  const percentage = Math.round((budget.spent / budget.limit) * 100);
  const remaining = budget.limit - budget.spent;

  return (
    <div className="rounded-2xl border border-[#e0e7e4] bg-white p-5 shadow-[0_2px_12px_rgba(20,40,30,0.02)] transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <CategoryIcon category={budget.color} icon={budget.icon} />

          <div>
            <div className="text-[14px] font-semibold">{budget.name}</div>
            <div className="mt-0.5 text-[10px] text-[#8b9aa4]">
              Monthly budget
            </div>
          </div>
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${
            budget.status === "Watch"
              ? "bg-[#fff0ee] text-[#d6534a]"
              : "bg-[#e9f9ee] text-[#008c3a]"
          }`}
        >
          {budget.status}
        </span>
      </div>

      <div className="mt-6 flex items-end justify-between">
        <div>
          <div className="text-[21px] font-semibold">
            ₹{budget.spent.toLocaleString("en-IN")}
          </div>

          <div className="mt-1 text-[11px] text-[#87959e]">
            of ₹{budget.limit.toLocaleString("en-IN")} limit
          </div>
        </div>

        <div className="text-right">
          <div className="text-[13px] font-semibold text-[#53667b]">
            {percentage}%
          </div>

          <div className="mt-1 text-[10px] text-[#00a844]">
            ₹{remaining.toLocaleString("en-IN")} left
          </div>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#edf1ef]">
        <div
          className={`h-full rounded-full ${
            budget.status === "Watch" ? "bg-[#e8a321]" : "bg-[#009c40]"
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      <div className="mt-4 flex justify-between">
        <button className="rounded-lg border border-[#dfe6e3] px-4 py-2 text-[11px] font-medium text-[#60727d] hover:bg-[#f7faf8]">
          Edit
        </button>

        <button className="rounded-lg bg-[#071126] px-4 py-2 text-[11px] font-medium text-white hover:bg-[#111d35]">
          View Details
        </button>
      </div>
    </div>
  );
}

function CategoryIcon({
  category,
  icon,
}: {
  category: string;
  icon: string;
}) {
  const classes: Record<string, string> = {
    orange: "bg-[#fff0e7] text-[#d76b27]",
    blue: "bg-[#edf3ff] text-[#4e78c4]",
    purple: "bg-[#f1edff] text-[#7557c7]",
    pink: "bg-[#fff0f4] text-[#c85c7b]",
    green: "bg-[#e8faef] text-[#00a844]",
    teal: "bg-[#e8f8f7] text-[#168a83]",
  };

  return (
    <div
      className={`flex h-10 w-10 items-center justify-center rounded-xl text-[15px] ${
        classes[category] ?? "bg-[#edf3f0] text-[#526d65]"
      }`}
    >
      {icon}
    </div>
  );
}