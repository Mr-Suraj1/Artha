const monthlyData = [
  { month: "Mar", income: 42000, expenses: 26000 },
  { month: "Apr", income: 45000, expenses: 28000 },
  { month: "May", income: 44000, expenses: 30000 },
  { month: "Jun", income: 47000, expenses: 29000 },
  { month: "Jul", income: 48000, expenses: 31000 },
  { month: "Aug", income: 50000, expenses: 31200 },
];

const categories = [
  { name: "Food", amount: "₹7,200", percent: 23, color: "bg-[#00a94f]" },
  { name: "Shopping", amount: "₹5,000", percent: 16, color: "bg-[#536dfe]" },
  { name: "Transport", amount: "₹3,100", percent: 10, color: "bg-[#8b5cf6]" },
  { name: "Bills", amount: "₹2,800", percent: 9, color: "bg-[#f59e0b]" },
];

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#07152f]">
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-20 h-[88px] border-b border-[#e2e8e5] bg-white">
        <div className="ml-[277px] flex h-full items-center justify-between px-8">
          <div className="flex h-11 w-[355px] items-center rounded-xl border border-[#dce5e1] bg-white px-4 text-sm text-[#8a98a8]">
            <span className="mr-3">⌕</span>
            Search...
          </div>

          <div className="flex items-center gap-6">
            <span className="text-xl text-[#637287]">♧</span>
            <span className="text-xl text-[#637287]">□</span>

            <div className="h-8 w-px bg-[#e2e8e5]" />

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dff7e8] text-sm font-semibold text-[#008f43]">
                SR
              </div>

              <div>
                <p className="text-sm font-semibold">Suraj</p>
                <p className="text-xs text-[#8290a2]">Personal</p>
              </div>

              <span className="text-xs text-[#718096]">⌄</span>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="fixed bottom-0 left-0 top-0 w-[277px] border-r border-[#e2e8e5] bg-white">
        <div className="border-b border-[#e2e8e5] px-7 py-7">
          <h1 className="font-serif text-[25px] font-bold tracking-tight">
            ARTHA
          </h1>

          <p className="mt-0.5 text-[11px] tracking-wide text-[#8190a4]">
            FINANCIAL INTELLIGENCE
          </p>
        </div>

        <nav className="px-4 pt-7">
          <p className="px-3 text-xs font-semibold tracking-wide text-[#8a98a8]">
            OVERVIEW
          </p>

          <div className="mt-5 space-y-2">
            <a
              href="/dashboard"
              className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]"
            >
              <span>▦</span>
              Dashboard
            </a>

            <a
              href="/transactions"
              className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]"
            >
              <span>▣</span>
              Transactions
            </a>

            <a
              href="/budgets"
              className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]"
            >
              <span>▱</span>
              Budgets
            </a>

            <a
              href="/savings-goals"
              className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]"
            >
              <span>◎</span>
              Savings Goals
            </a>

            <a
              href="/analytics"
              className="flex h-12 items-center gap-4 rounded-xl bg-[#e9f9ef] px-4 font-medium text-[#008f43]"
            >
              <span>↗</span>
              Analytics
            </a>
          </div>

          <p className="mt-10 px-3 text-xs font-semibold tracking-wide text-[#8a98a8]">
            INTELLIGENCE
          </p>

          <a
            href="/ai-assistant"
            className="mt-5 flex h-12 items-center justify-between rounded-xl px-4 text-[#52657e]"
          >
            <div className="flex items-center gap-4">
              <span className="text-[#00a94f]">✣</span>
              AI Assistant
            </div>

            <span className="h-2 w-2 rounded-full bg-[#00a94f]" />
          </a>
        </nav>

        <a
          href="/settings"
          className="absolute bottom-6 left-4 right-4 flex h-12 items-center gap-4 px-4 text-[#52657e]"
        >
          <span>⚙</span>
          Settings
        </a>
      </aside>

      {/* Main */}
      <main className="ml-[277px] pt-[88px]">
        <div className="px-11 py-10">
          {/* Page Heading */}
          <div className="flex items-end justify-between">
            <div>
              <div className="mb-2 text-sm text-[#718198]">
                Finance / Analytics
              </div>

              <h2 className="font-serif text-[43px] font-bold tracking-tight">
                Analytics
              </h2>

              <p className="mt-2 text-[15px] text-[#718198]">
                Understand your spending patterns and financial progress.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="rounded-xl border border-[#dce5e1] bg-white px-4 py-3 text-sm text-[#52657e]">
                Jul 2026
              </button>

              <button className="rounded-xl border border-[#dce5e1] bg-white px-4 py-3 text-sm text-[#52657e]">
                Aug 2026
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-9 grid grid-cols-4 gap-5">
            <StatCard
              label="TOTAL INCOME"
              value="₹50,000"
              change="+5.2%"
              text="vs last month"
              icon="↓"
              positive
            />

            <StatCard
              label="TOTAL EXPENSES"
              value="₹31,200"
              change="-2.1%"
              text="vs last month"
              icon="↑"
              positive
            />

            <StatCard
              label="SAVINGS"
              value="₹18,800"
              change="+12.5%"
              text="vs last month"
              icon="◆"
              positive
            />

            <StatCard
              label="SAVINGS RATE"
              value="37.6%"
              change="+2.1%"
              text="vs last month"
              icon="%"
              positive
            />
          </div>

          {/* Main Charts */}
          <div className="mt-6 grid grid-cols-[1.65fr_1fr] gap-5">
            {/* Income vs Expenses */}
            <section className="rounded-2xl border border-[#dfe7e4] bg-white p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold">
                    Income vs Expenses
                  </h3>

                  <p className="mt-1 text-sm text-[#8290a2]">
                    Monthly financial activity
                  </p>
                </div>

                <button className="text-[#718198]">•••</button>
              </div>

              <div className="mt-8">
                <div className="flex h-[285px] items-end justify-between gap-5 border-b border-[#e8eeeb] px-2">
                  {monthlyData.map((item) => {
                    const incomeHeight = (item.income / 55000) * 235;
                    const expenseHeight = (item.expenses / 55000) * 235;

                    return (
                      <div
                        key={item.month}
                        className="flex h-full flex-1 items-end justify-center gap-2"
                      >
                        <div
                          className="w-5 rounded-t-md bg-[#17233b]"
                          style={{ height: `${incomeHeight}px` }}
                          title={`Income ₹${item.income.toLocaleString(
                            "en-IN"
                          )}`}
                        />

                        <div
                          className="w-5 rounded-t-md bg-[#e98b8b]"
                          style={{ height: `${expenseHeight}px` }}
                          title={`Expenses ₹${item.expenses.toLocaleString(
                            "en-IN"
                          )}`}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex justify-between px-2 text-xs text-[#8290a2]">
                  {monthlyData.map((item) => (
                    <span key={item.month}>{item.month}</span>
                  ))}
                </div>

                <div className="mt-6 flex justify-center gap-6 text-xs text-[#718198]">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#17233b]" />
                    Income
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e98b8b]" />
                    Expenses
                  </div>
                </div>
              </div>
            </section>

            {/* Spending Category */}
            <section className="rounded-2xl border border-[#dfe7e4] bg-white p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold">
                    Spending by Category
                  </h3>

                  <p className="mt-1 text-sm text-[#8290a2]">
                    This month
                  </p>
                </div>

                <button className="text-[#718198]">•••</button>
              </div>

              <div className="mt-7 flex justify-center">
                <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-[conic-gradient(#00a94f_0_23%,#536dfe_23%_39%,#8b5cf6_39%_49%,#f59e0b_49%_58%,#e8eeeb_58%_100%)]">
                  <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                    <p className="font-serif text-2xl font-bold">₹31.2k</p>
                    <p className="text-xs text-[#8290a2]">Total spent</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {categories.map((category) => (
                  <div
                    key={category.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${category.color}`}
                      />

                      <span className="text-[#52657e]">
                        {category.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-medium">{category.amount}</span>
                      <span className="text-xs text-[#8290a2]">
                        {category.percent}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Bottom Section */}
          <div className="mt-6 grid grid-cols-2 gap-5">
            {/* Financial Health */}
            <section className="rounded-2xl border border-[#dfe7e4] bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold">
                    Financial Health
                  </h3>

                  <p className="mt-1 text-sm text-[#8290a2]">
                    Your overall financial position
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#00a94f] text-sm font-bold text-[#008f43]">
                  82
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-[#f5f8f7] p-4 text-sm leading-6 text-[#65768b]">
                Your financial health improved because your savings rate
                increased and your discretionary spending decreased.
              </div>

              <HealthBar label="Savings Rate" value="90%" width="90%" />
              <HealthBar label="Budget Adherence" value="78%" width="78%" />
              <HealthBar label="Goal Progress" value="85%" width="85%" />
            </section>

            {/* AI Insights */}
            <section className="rounded-2xl border border-[#d6eee0] bg-[#effbf4] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00a94f] text-white">
                  ✣
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold">
                    AI Insights
                  </h3>

                  <p className="text-sm text-[#8290a2]">
                    Personalized observations
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Insight text="Your savings increased in May and June despite higher travel expenses." />

                <Insight text="Keep shopping below ₹4,000/month to stay on track with your yearly goal." />

                <Insight text="Maintaining your current savings rate could accelerate your emergency fund completion." />
              </div>

              <button className="mt-5 text-sm font-semibold text-[#008f43]">
                View all insights →
              </button>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  change,
  text,
  icon,
  positive,
}: {
  label: string;
  value: string;
  change: string;
  text: string;
  icon: string;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#dfe7e4] bg-white p-6">
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold tracking-wide text-[#718198]">
          {label}
        </p>

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3f7f5] text-sm text-[#52657e]">
          {icon}
        </div>
      </div>

      <p className="mt-5 font-serif text-[28px] font-bold">{value}</p>

      <div className="mt-3 flex gap-2 text-xs">
        <span
          className={
            positive ? "font-semibold text-[#00a94f]" : "text-[#e25555]"
          }
        >
          {change}
        </span>

        <span className="text-[#8290a2]">{text}</span>
      </div>
    </div>
  );
}

function HealthBar({
  label,
  value,
  width,
}: {
  label: string;
  value: string;
  width: string;
}) {
  return (
    <div className="mt-5">
      <div className="mb-2 flex justify-between text-xs">
        <span className="text-[#65768b]">{label}</span>
        <span className="font-semibold text-[#52657e]">{value}</span>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-[#e5ece8]">
        <div
          className="h-full rounded-full bg-[#00a94f]"
          style={{ width }}
        />
      </div>
    </div>
  );
}

function Insight({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-[#d6eee0] bg-white/70 p-4">
      <div className="flex gap-3">
        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d9f6e5] text-xs text-[#008f43]">
          ✓
        </span>

        <p className="text-sm leading-5 text-[#52657e]">{text}</p>
      </div>
    </div>
  );
}
