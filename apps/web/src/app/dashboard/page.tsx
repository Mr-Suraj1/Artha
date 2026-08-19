"use client";

import {
  ArrowDown,
  ArrowUp,
  Bell,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  Lightbulb,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  ShoppingBag,
  Car,
  Utensils,
  Receipt,
} from "lucide-react";

const summaryCards = [
  {
    label: "Total Balance",
    value: "₹42,500",
    change: "+8.4%",
    description: "vs last month",
    icon: Wallet,
  },
  {
    label: "Income",
    value: "₹50,000",
    change: "+5.2%",
    description: "this month",
    icon: ArrowDown,
  },
  {
    label: "Expenses",
    value: "₹31,200",
    change: "-6.1%",
    description: "vs last month",
    icon: ArrowUp,
  },
  {
    label: "Savings",
    value: "₹18,800",
    change: "37.6%",
    description: "savings rate",
    icon: TrendingUp,
  },
];

const transactions = [
  {
    name: "Domino's Pizza",
    category: "Food",
    amount: "-₹650",
    time: "Today, 2:30 PM",
    icon: Utensils,
    type: "expense",
  },
  {
    name: "Uber",
    category: "Transport",
    amount: "-₹340",
    time: "Yesterday",
    icon: Car,
    type: "expense",
  },
  {
    name: "Amazon",
    category: "Shopping",
    amount: "-₹2,499",
    time: "Aug 18",
    icon: ShoppingBag,
    type: "expense",
  },
  {
    name: "Salary",
    category: "Income",
    amount: "+₹50,000",
    time: "Aug 01",
    icon: Receipt,
    type: "income",
  },
];

const budgets = [
  {
    name: "Food",
    spent: "₹4,800",
    limit: "₹6,000",
    percentage: 80,
  },
  {
    name: "Travel",
    spent: "₹2,100",
    limit: "₹3,000",
    percentage: 70,
  },
  {
    name: "Shopping",
    spent: "₹3,200",
    limit: "₹4,000",
    percentage: 80,
  },
];

const chartData = [42, 58, 47, 68, 54, 76, 62, 84, 70, 92, 78, 88];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-950">
      <div className="flex min-h-screen">
        {/* ================= SIDEBAR ================= */}
        <aside className="hidden w-60 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
          {/* Brand */}
          <div className="flex h-20 items-center border-b border-slate-100 px-6">
            <div>
              <h1 className="text-xl font-bold tracking-tight">ARTHA</h1>
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Financial Intelligence
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-6">
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Overview
            </p>

            <div className="space-y-1">
              <SidebarItem
                icon={LayoutDashboard}
                label="Dashboard"
                active
              />
              <SidebarItem
                icon={Receipt}
                label="Transactions"
              />
              <SidebarItem
                icon={Wallet}
                label="Budgets"
              />
              <SidebarItem
                icon={Target}
                label="Savings Goals"
              />
              <SidebarItem
                icon={TrendingUp}
                label="Analytics"
              />
            </div>

            <p className="mb-3 mt-8 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Intelligence
            </p>

            <div className="space-y-1">
              <SidebarItem
                icon={Sparkles}
                label="AI Assistant"
                ai
              />
            </div>
          </nav>

          {/* Bottom */}
          <div className="border-t border-slate-100 p-3">
            <SidebarItem icon={Settings} label="Settings" />

            <div className="mt-3 rounded-xl bg-slate-50 p-3">
              <p className="text-xs font-semibold">ARTHA Intelligence</p>
              <p className="mt-1 text-[11px] leading-4 text-slate-500">
                Your financial data, turned into useful decisions.
              </p>
            </div>
          </div>
        </aside>

        {/* ================= MAIN ================= */}
        <main className="min-w-0 flex-1">
          {/* Topbar */}
          <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur md:px-8">
            <div className="flex items-center gap-4">
              {/* Mobile brand */}
              <div className="lg:hidden">
                <p className="text-lg font-bold">ARTHA</p>
              </div>

              {/* Search */}
              <div className="hidden w-72 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  placeholder="Search transactions..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <button className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100">
                <Bell className="h-5 w-5" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-green-600" />
              </button>

              <button className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100">
                <CalendarDays className="h-5 w-5" />
              </button>

              <div className="hidden h-7 w-px bg-slate-200 sm:block" />

              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-sm font-semibold text-green-700">
                  SR
                </div>

                <div className="hidden sm:block">
                  <p className="text-xs font-semibold">Suraj</p>
                  <p className="text-[10px] text-slate-400">Personal</p>
                </div>

                <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            {/* Greeting */}
            <section className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
              <div>
                <p className="text-sm text-slate-500">
                  Wednesday, August 19, 2026
                </p>

                <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                  Good morning, Suraj
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Here&apos;s how your finances are looking this month.
                </p>
              </div>

              {/* Quick actions */}
              <div className="flex flex-wrap gap-2">
                <ActionButton
                  icon={Plus}
                  label="Add Expense"
                  primary
                />

                <ActionButton
                  icon={Plus}
                  label="Add Income"
                />

                <ActionButton
                  icon={Wallet}
                  label="Create Budget"
                />

                <ActionButton
                  icon={Target}
                  label="Add Goal"
                />
              </div>
            </section>

            {/* ================= SUMMARY ================= */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {summaryCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.label}
                    className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-slate-500">
                        {card.label}
                      </p>

                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50">
                        <Icon className="h-4 w-4 text-slate-600" />
                      </div>
                    </div>

                    <p className="mt-4 text-2xl font-bold tracking-tight">
                      {card.value}
                    </p>

                    <div className="mt-2 flex items-center gap-1.5">
                      <span
                        className={`text-xs font-semibold ${
                          card.change.startsWith("-")
                            ? "text-red-600"
                            : "text-green-600"
                        }`}
                      >
                        {card.change}
                      </span>

                      <span className="text-xs text-slate-400">
                        {card.description}
                      </span>
                    </div>
                  </div>
                );
              })}
            </section>

            {/* ================= MAIN GRID ================= */}
            <section className="mt-4 grid gap-4 xl:grid-cols-[1.7fr_1fr]">
              {/* Spending Chart */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">Spending Overview</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Your spending activity over the last 30 days
                    </p>
                  </div>

                  <button className="flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-500">
                    This month
                    <ChevronDown className="h-3 w-3" />
                  </button>
                </div>

                {/* Chart */}
                <div className="mt-8 h-64">
                  <div className="relative flex h-full items-end gap-2 border-b border-l border-slate-100 px-3 pb-0 md:gap-4">
                    {/* Grid lines */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-slate-100" />
                    <div className="pointer-events-none absolute inset-x-0 top-1/4 border-t border-dashed border-slate-100" />
                    <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-slate-100" />
                    <div className="pointer-events-none absolute inset-x-0 top-3/4 border-t border-dashed border-slate-100" />

                    {chartData.map((height, index) => (
                      <div
                        key={index}
                        className="group relative flex h-full flex-1 items-end"
                      >
                        <div
                          className={`w-full rounded-t-sm transition ${
                            index === 9
                              ? "bg-green-600"
                              : "bg-green-100 group-hover:bg-green-200"
                          }`}
                          style={{ height: `${height}%` }}
                        />

                        {index === 9 && (
                          <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] text-white">
                            ₹4,800
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-2 flex justify-between pl-3 text-[10px] text-slate-400">
                    <span>Aug 01</span>
                    <span>Aug 08</span>
                    <span>Aug 15</span>
                    <span>Aug 22</span>
                    <span>Aug 31</span>
                  </div>
                </div>
              </div>

              {/* AI Insight */}
              <div className="relative overflow-hidden rounded-xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-6">
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-green-100/60 blur-2xl" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-white">
                        <Sparkles className="h-4 w-4" />
                      </div>

                      <div>
                        <p className="text-sm font-semibold">
                          ARTHA Insight
                        </p>
                        <p className="text-[10px] text-slate-400">
                          Based on your recent activity
                        </p>
                      </div>
                    </div>

                    <button className="rounded-md p-1 text-slate-400 hover:bg-white">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-7">
                    <p className="text-lg font-semibold leading-6">
                      Food spending increased by 28%.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      You&apos;ve spent ₹7,200 on food this month. That&apos;s
                      ₹1,800 more than your average.
                    </p>
                  </div>

                  <div className="mt-5 rounded-lg border border-green-100 bg-white/80 p-3">
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-green-600" />

                      <p className="text-xs font-medium text-slate-700">
                        Suggested action
                      </p>
                    </div>

                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      Consider setting a food budget of ₹6,000 next month.
                    </p>
                  </div>

                  <button className="mt-5 text-xs font-semibold text-green-700 hover:text-green-800">
                    View all insights →
                  </button>
                </div>
              </div>
            </section>

            {/* ================= LOWER GRID ================= */}
            <section className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
              {/* Transactions */}
              <div className="rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
                  <div>
                    <h3 className="font-semibold">Recent Transactions</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Your latest financial activity
                    </p>
                  </div>

                  <button className="text-xs font-semibold text-green-700 hover:text-green-800">
                    View all
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {transactions.map((transaction) => {
                    const Icon = transaction.icon;

                    return (
                      <div
                        key={`${transaction.name}-${transaction.time}`}
                        className="flex items-center justify-between px-5 py-4 transition hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50">
                            <Icon className="h-4 w-4 text-slate-600" />
                          </div>

                          <div>
                            <p className="text-sm font-medium">
                              {transaction.name}
                            </p>

                            <div className="mt-0.5 flex items-center gap-2">
                              <span className="text-[11px] text-slate-400">
                                {transaction.category}
                              </span>

                              <span className="h-1 w-1 rounded-full bg-slate-300" />

                              <span className="text-[11px] text-slate-400">
                                {transaction.time}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p
                          className={`text-sm font-semibold ${
                            transaction.type === "income"
                              ? "text-green-600"
                              : "text-slate-900"
                          }`}
                        >
                          {transaction.amount}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Budget */}
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Budget Status</h3>
                      <p className="mt-1 text-xs text-slate-500">
                        August 2026
                      </p>
                    </div>

                    <button className="text-xs font-semibold text-green-700">
                      Manage
                    </button>
                  </div>

                  <div className="mt-5 space-y-5">
                    {budgets.map((budget) => (
                      <div key={budget.name}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-700">
                            {budget.name}
                          </span>

                          <span className="text-slate-400">
                            {budget.spent} / {budget.limit}
                          </span>
                        </div>

                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${
                              budget.percentage >= 80
                                ? "bg-amber-500"
                                : "bg-green-600"
                            }`}
                            style={{
                              width: `${budget.percentage}%`,
                            }}
                          />
                        </div>

                        <p className="mt-1 text-right text-[10px] text-slate-400">
                          {budget.percentage}% used
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Savings Goal */}
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50">
                        <Target className="h-4 w-4 text-green-600" />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold">
                          New Laptop
                        </h3>
                        <p className="text-[10px] text-slate-400">
                          Savings Goal
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-semibold text-green-600">
                      43.7%
                    </span>
                  </div>

                  <div className="mt-5 flex items-end justify-between">
                    <p className="text-xl font-bold">₹35,000</p>
                    <p className="text-xs text-slate-400">of ₹80,000</p>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[43.7%] rounded-full bg-green-600" />
                  </div>

                  <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                    <span>Saved</span>
                    <span>Approx. 4 months remaining</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Financial Health */}
            <section className="mt-4 rounded-xl border border-slate-200 bg-white p-5 md:p-6">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div className="max-w-lg">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50">
                      <CircleHelp className="h-4 w-4 text-green-600" />
                    </div>

                    <h3 className="font-semibold">Financial Health</h3>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Your financial health is improving. Your current savings
                    rate and budget adherence indicate healthy progress.
                  </p>
                </div>

                <div className="flex gap-8">
                  <HealthMetric label="Savings Rate" value="90%" />
                  <HealthMetric label="Budget Adherence" value="78%" />
                  <HealthMetric label="Goal Progress" value="85%" />
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function SidebarItem({
  icon: Icon,
  label,
  active = false,
  ai = false,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  ai?: boolean;
}) {
  return (
    <button
      className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
        active
          ? "bg-green-50 font-medium text-green-700"
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      <Icon
        className={`h-4 w-4 ${
          active
            ? "text-green-600"
            : ai
              ? "text-green-600"
              : "text-slate-400 group-hover:text-slate-700"
        }`}
      />

      <span>{label}</span>

      {ai && (
        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-green-500" />
      )}
    </button>
  );
}

function ActionButton({
  icon: Icon,
  label,
  primary = false,
}: {
  icon: React.ElementType;
  label: string;
  primary?: boolean;
}) {
  return (
    <button
      className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
        primary
          ? "border-green-600 bg-green-600 text-white hover:bg-green-700"
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

function HealthMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-20">
      <p className="text-[10px] text-slate-400">{label}</p>

      <p className="mt-1 text-lg font-bold text-green-600">{value}</p>

      <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-green-600"
          style={{ width: value }}
        />
      </div>
    </div>
  );
}