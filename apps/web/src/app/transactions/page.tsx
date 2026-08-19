"use client";

import { useState } from "react";

type Transaction = {
  id: number;
  name: string;
  category: string;
  method: string;
  date: string;
  amount: number;
  type: "expense" | "income";
  status: "Completed" | "Pending";
};

const transactions: Transaction[] = [
  {
    id: 1,
    name: "Domino's Pizza",
    category: "Food",
    method: "UPI",
    date: "Today, 2:30 PM",
    amount: 650,
    type: "expense",
    status: "Completed",
  },
  {
    id: 2,
    name: "Uber",
    category: "Transport",
    method: "UPI",
    date: "Today, 11:20 AM",
    amount: 340,
    type: "expense",
    status: "Completed",
  },
  {
    id: 3,
    name: "Amazon",
    category: "Shopping",
    method: "Card",
    date: "Yesterday",
    amount: 2499,
    type: "expense",
    status: "Completed",
  },
  {
    id: 4,
    name: "Salary",
    category: "Income",
    method: "Bank",
    date: "Aug 01",
    amount: 50000,
    type: "income",
    status: "Completed",
  },
  {
    id: 5,
    name: "Netflix",
    category: "Entertainment",
    method: "Card",
    date: "Aug 18",
    amount: 649,
    type: "expense",
    status: "Completed",
  },
  {
    id: 6,
    name: "Swiggy",
    category: "Food",
    method: "UPI",
    date: "Aug 17",
    amount: 780,
    type: "expense",
    status: "Pending",
  },
];

const navItems = [
  { name: "Dashboard", icon: "▦", href: "/dashboard" },
  { name: "Transactions", icon: "▣", href: "/transactions" },
  { name: "Budgets", icon: "▱", href: "/budgets" },
  { name: "Savings Goals", icon: "◎", href: "/savings-goals" },
  { name: "Analytics", icon: "↗", href: "/analytics" },
];

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.name.toLowerCase().includes(search.toLowerCase()) ||
      transaction.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Income" && transaction.type === "income") ||
      (filter === "Expenses" && transaction.type === "expense");

    return matchesSearch && matchesFilter;
  });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const netSavings = totalIncome - totalExpenses;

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
              const active = item.name === "Transactions";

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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transactions..."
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
          {/* Page heading */}
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] text-[#81919b]">
                Finance / Transactions
              </div>

              <h1 className="text-[34px] font-semibold tracking-[-0.035em] md:text-[40px]">
                Transactions
              </h1>

              <p className="mt-2 text-[14px] text-[#71828d]">
                Track and manage your income and expenses.
              </p>
            </div>

            <button className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#009c40] px-5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#008b39]">
              <span className="text-[18px]">+</span>
              Add Transaction
            </button>
          </div>

          {/* Summary cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <SummaryCard
              label="TOTAL INCOME"
              value={`₹${totalIncome.toLocaleString("en-IN")}`}
              icon="↓"
              iconClass="bg-[#e8faef] text-[#00a844]"
            />

            <SummaryCard
              label="TOTAL EXPENSES"
              value={`₹${totalExpenses.toLocaleString("en-IN")}`}
              icon="↑"
              iconClass="bg-[#fff0ef] text-[#e04c45]"
            />

            <SummaryCard
              label="NET SAVINGS"
              value={`₹${netSavings.toLocaleString("en-IN")}`}
              icon="◈"
              iconClass="bg-[#edf5f2] text-[#536d65]"
            />
          </div>

          {/* Transactions panel */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#e0e7e4] bg-white shadow-[0_2px_12px_rgba(20,40,30,0.025)]">
            {/* Toolbar */}
            <div className="flex flex-col gap-4 border-b border-[#edf1ef] p-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-[17px] font-semibold">All Transactions</h2>
                <p className="mt-1 text-[12px] text-[#84939d]">
                  {filteredTransactions.length} transactions found
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", "Income", "Expenses"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-lg border px-4 py-2 text-[12px] font-medium transition ${
                      filter === item
                        ? "border-[#009c40] bg-[#eaf9ef] text-[#008c3a]"
                        : "border-[#dfe6e3] bg-white text-[#657681] hover:bg-[#f7faf8]"
                    }`}
                  >
                    {item}
                  </button>
                ))}

                <button className="rounded-lg border border-[#dfe6e3] px-4 py-2 text-[12px] text-[#657681] hover:bg-[#f7faf8]">
                  Date range ▾
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse">
                <thead>
                  <tr className="border-b border-[#edf1ef] bg-[#fbfcfc] text-left">
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-[0.08em] text-[#87969f]">
                      DATE
                    </th>
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-[0.08em] text-[#87969f]">
                      TRANSACTION
                    </th>
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-[0.08em] text-[#87969f]">
                      CATEGORY
                    </th>
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-[0.08em] text-[#87969f]">
                      METHOD
                    </th>
                    <th className="px-6 py-4 text-right text-[10px] font-semibold tracking-[0.08em] text-[#87969f]">
                      AMOUNT
                    </th>
                    <th className="px-6 py-4 text-center text-[10px] font-semibold tracking-[0.08em] text-[#87969f]">
                      STATUS
                    </th>
                    <th className="px-6 py-4 text-center text-[10px] font-semibold tracking-[0.08em] text-[#87969f]">
                      ACTIONS
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-b border-[#edf1ef] last:border-0 hover:bg-[#fbfdfc]"
                    >
                      <td className="px-6 py-5 text-[12px] text-[#72838e]">
                        {transaction.date}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <TransactionIcon
                            category={transaction.category}
                          />

                          <div>
                            <div className="text-[13px] font-semibold text-[#142035]">
                              {transaction.name}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#8b9aa4]">
                              {transaction.category}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-[12px] text-[#61727d]">
                        {transaction.category}
                      </td>

                      <td className="px-6 py-5 text-[12px] text-[#61727d]">
                        {transaction.method}
                      </td>

                      <td
                        className={`px-6 py-5 text-right text-[13px] font-semibold ${
                          transaction.type === "income"
                            ? "text-[#009c40]"
                            : "text-[#182238]"
                        }`}
                      >
                        {transaction.type === "income" ? "+" : "-"}₹
                        {transaction.amount.toLocaleString("en-IN")}
                      </td>

                      <td className="px-6 py-5 text-center">
                        <span
                          className={`rounded-full px-3 py-1 text-[10px] font-medium ${
                            transaction.status === "Completed"
                              ? "bg-[#e9f9ee] text-[#008c3a]"
                              : "bg-[#fff5df] text-[#a36a00]"
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-center">
                        <button className="text-[17px] tracking-widest text-[#84929b] hover:text-[#142035]">
                          ···
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredTransactions.length === 0 && (
                <div className="px-6 py-16 text-center text-sm text-[#84939d]">
                  No transactions found.
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#edf1ef] px-5 py-4">
              <span className="text-[11px] text-[#8998a1]">
                Showing {filteredTransactions.length} of {transactions.length}
              </span>

              <div className="flex items-center gap-1">
                <button className="rounded-lg border border-[#dfe6e3] px-3 py-1.5 text-[11px] text-[#9aa6ad]">
                  Previous
                </button>

                <button className="rounded-lg bg-[#071126] px-3 py-1.5 text-[11px] text-white">
                  1
                </button>

                <button className="rounded-lg border border-[#dfe6e3] px-3 py-1.5 text-[11px] text-[#64747e]">
                  2
                </button>

                <button className="rounded-lg border border-[#dfe6e3] px-3 py-1.5 text-[11px] text-[#64747e]">
                  3
                </button>

                <button className="rounded-lg border border-[#dfe6e3] px-3 py-1.5 text-[11px] text-[#64747e]">
                  Next
                </button>
              </div>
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
}: {
  label: string;
  value: string;
  icon: string;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-[#e0e7e4] bg-white p-5 shadow-[0_2px_12px_rgba(20,40,30,0.02)]">
      <div className="flex items-start justify-between">
        <span className="text-[10px] font-semibold tracking-[0.08em] text-[#81919b]">
          {label}
        </span>

        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl text-[17px] ${iconClass}`}
        >
          {icon}
        </span>
      </div>

      <div className="mt-4 text-[26px] font-semibold tracking-[-0.03em]">
        {value}
      </div>
    </div>
  );
}

function TransactionIcon({ category }: { category: string }) {
  const icon =
    category === "Food"
      ? "♨"
      : category === "Transport"
        ? "▣"
        : category === "Shopping"
          ? "□"
          : category === "Entertainment"
            ? "♪"
            : "₹";

  return (
    <div
      className={`flex h-9 w-9 items-center justify-center rounded-full text-[14px] ${
        category === "Food"
          ? "bg-[#fff0e7] text-[#d76b27]"
          : category === "Transport"
            ? "bg-[#edf3ff] text-[#4e78c4]"
            : category === "Shopping"
              ? "bg-[#f1edff] text-[#7557c7]"
              : category === "Entertainment"
                ? "bg-[#fff0f4] text-[#c85c7b]"
                : "bg-[#e8faef] text-[#00a844]"
      }`}
    >
      {icon}
    </div>
  );
}