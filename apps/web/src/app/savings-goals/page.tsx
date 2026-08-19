const goals = [
  {
    name: "New Laptop",
    target: "₹80,000",
    saved: "₹35,000",
    progress: 44,
    deadline: "December 2026",
    icon: "▣",
  },
  {
    name: "Emergency Fund",
    target: "₹1,00,000",
    saved: "₹52,500",
    progress: 53,
    deadline: "June 2027",
    icon: "◉",
  },
  {
    name: "Goa Trip",
    target: "₹30,000",
    saved: "₹18,000",
    progress: 60,
    deadline: "March 2027",
    icon: "⌁",
  },
];

export default function SavingsGoalsPage() {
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
            <a href="/dashboard" className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]">
              <span>▦</span>
              Dashboard
            </a>

            <a href="/transactions" className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]">
              <span>▣</span>
              Transactions
            </a>

            <a href="/budgets" className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]">
              <span>▱</span>
              Budgets
            </a>

            <a
              href="/savings-goals"
              className="flex h-12 items-center gap-4 rounded-xl bg-[#e9f9ef] px-4 font-medium text-[#008f43]"
            >
              <span>◎</span>
              Savings Goals
            </a>

            <a href="/analytics" className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]">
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
          <div className="mb-2 text-sm text-[#718198]">
            Finance / Savings Goals
          </div>

          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-serif text-[43px] font-bold tracking-tight">
                Savings Goals
              </h2>
              <p className="mt-2 text-[15px] text-[#718198]">
                Turn your plans into achievable financial goals.
              </p>
            </div>

            <button className="rounded-xl bg-[#00a94f] px-6 py-3.5 text-sm font-semibold text-white shadow-sm">
              + Create Goal
            </button>
          </div>

          {/* Summary */}
          <div className="mt-9 grid grid-cols-3 gap-5">
            <SummaryCard label="TOTAL GOALS" value="3" />
            <SummaryCard label="TOTAL SAVED" value="₹72,500" />
            <SummaryCard label="TARGET AMOUNT" value="₹1,50,000" />
          </div>

          {/* AI Insight */}
          <div className="mt-6 rounded-2xl border border-[#d6eee0] bg-[#effbf4] p-6">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9f6e5] text-[#00a94f]">
                  ✣
                </div>

                <div>
                  <p className="font-semibold">AI Progress Insight</p>
                  <p className="mt-1 max-w-[700px] text-sm leading-6 text-[#65768b]">
                    You&apos;re making good progress. Your savings increased by
                    <span className="font-semibold text-[#008f43]"> 12%</span>{" "}
                    compared to last month. Increasing your monthly contribution
                    by ₹1,000 could help you reach your laptop goal earlier.
                  </p>
                </div>
              </div>

              <button className="rounded-lg border border-[#cde5d7] bg-white px-4 py-2 text-sm font-medium text-[#008f43]">
                View Strategy
              </button>
            </div>
          </div>

          {/* Goals */}
          <div className="mt-9">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold">Your Goals</h3>
                <p className="mt-1 text-sm text-[#718198]">
                  Track your progress and stay focused.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-5">
              {goals.map((goal) => (
                <GoalCard key={goal.name} {...goal} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SummaryCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-[#dfe7e4] bg-white p-6">
      <p className="text-xs font-semibold tracking-wide text-[#718198]">
        {label}
      </p>
      <p className="mt-5 font-serif text-[30px] font-bold">{value}</p>
    </div>
  );
}

function GoalCard({
  name,
  target,
  saved,
  progress,
  deadline,
  icon,
}: {
  name: string;
  target: string;
  saved: string;
  progress: number;
  deadline: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-[#dfe7e4] bg-white p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1f5f3] text-[#52657e]">
            {icon}
          </div>

          <div>
            <h4 className="font-semibold">{name}</h4>
            <p className="text-xs text-[#8794a5]">{deadline}</p>
          </div>
        </div>

        <button className="text-[#8290a2]">⋮</button>
      </div>

      <div className="mt-7 flex items-end justify-between">
        <div>
          <p className="text-xs text-[#8794a5]">Saved</p>
          <p className="mt-1 text-lg font-semibold">{saved}</p>
        </div>

        <div className="text-right">
          <p className="text-xs text-[#8794a5]">Target</p>
          <p className="mt-1 text-sm font-medium">{target}</p>
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e8efeb]">
        <div
          className="h-full rounded-full bg-[#00a94f]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-2 flex justify-between text-xs">
        <span className="font-medium text-[#008f43]">
          {progress}% complete
        </span>
        <span className="text-[#8794a5]">
          ₹{Math.max(0, Number(target.replace(/[₹,]/g, "")) - Number(saved.replace(/[₹,]/g, ""))).toLocaleString("en-IN")} left
        </span>
      </div>

      <div className="mt-6 flex gap-3">
        <button className="flex-1 rounded-lg border border-[#dce5e1] py-2.5 text-sm font-medium">
          Edit
        </button>
        <button className="flex-1 rounded-lg bg-[#07152f] py-2.5 text-sm font-medium text-white">
          Add Money
        </button>
      </div>
    </div>
  );
}
