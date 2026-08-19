const stats = [
  {
    label: "Total Balance",
    value: "₹42,500",
    change: "+8.4%",
  },
  {
    label: "Monthly Income",
    value: "₹50,000",
    change: "+5.2%",
  },
  {
    label: "Monthly Expenses",
    value: "₹31,200",
    change: "-6.1%",
  },
  {
    label: "Savings",
    value: "₹18,800",
    change: "37.6%",
  },
];

const transactions = [
  {
    name: "Domino's",
    category: "Food",
    amount: "-₹650",
  },
  {
    name: "Uber",
    category: "Transport",
    amount: "-₹340",
  },
  {
    name: "Amazon",
    category: "Shopping",
    amount: "-₹2,499",
  },
  {
    name: "Salary",
    category: "Income",
    amount: "+₹50,000",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      {/* Navbar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="text-xl font-bold tracking-tight">ARTHA</div>

          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a href="#product" className="transition hover:text-slate-950">
              Product
            </a>
            <a href="#features" className="transition hover:text-slate-950">
              Features
            </a>
            <a href="#ai" className="transition hover:text-slate-950">
              AI Assistant
            </a>
            <a href="#how-it-works" className="transition hover:text-slate-950">
              How it works
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 sm:block">
              Log in
            </button>

            <button className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-5 inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
            Personal Financial Intelligence
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Understand your money.
            <br />
            <span className="text-green-600">Make better decisions.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            ARTHA helps you track your spending, understand financial
            patterns, manage budgets, and make smarter decisions with
            personalized AI-powered insights.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="w-full rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 sm:w-auto">
              Get Started Free
            </button>

            <button className="w-full rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto">
              See how it works
            </button>
          </div>
        </div>

        {/* Product Preview */}
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
            {/* Browser bar */}
            <div className="flex h-11 items-center gap-2 border-b border-slate-200 px-4">
              <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />

              <div className="mx-auto hidden rounded-md bg-slate-50 px-20 py-1 text-xs text-slate-400 sm:block">
                app.artha.finance
              </div>
            </div>

            <div className="grid md:grid-cols-[190px_1fr]">
              {/* Preview Sidebar */}
              <aside className="hidden border-r border-slate-200 bg-white p-4 md:block">
                <div className="mb-8 text-lg font-bold">ARTHA</div>

                <div className="space-y-1 text-sm">
                  <div className="rounded-lg bg-green-50 px-3 py-2 font-medium text-green-700">
                    Dashboard
                  </div>
                  <div className="px-3 py-2 text-slate-500">Transactions</div>
                  <div className="px-3 py-2 text-slate-500">Budgets</div>
                  <div className="px-3 py-2 text-slate-500">Savings Goals</div>
                  <div className="px-3 py-2 text-slate-500">Analytics</div>
                  <div className="px-3 py-2 text-slate-500">AI Assistant</div>
                </div>
              </aside>

              {/* Preview Dashboard */}
              <div className="bg-slate-50 p-5 md:p-7">
                <div className="mb-6">
                  <p className="text-xs text-slate-500">Dashboard</p>
                  <h2 className="mt-1 text-xl font-semibold">
                    Good morning, Suraj
                  </h2>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <p className="text-xs text-slate-500">{stat.label}</p>
                      <p className="mt-2 text-xl font-bold tracking-tight">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-green-600">
                        {stat.change}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Main dashboard */}
                <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
                  {/* Chart */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">Spending Overview</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          Current month
                        </p>
                      </div>

                      <span className="rounded-md bg-slate-50 px-2 py-1 text-xs text-slate-500">
                        August
                      </span>
                    </div>

                    <div className="mt-8 flex h-40 items-end gap-2">
                      {[35, 55, 42, 70, 48, 78, 62, 86, 68, 92, 75, 82].map(
                        (height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t-md bg-green-500/80"
                            style={{ height: `${height}%` }}
                          />
                        ),
                      )}
                    </div>

                    <div className="mt-3 flex justify-between text-[10px] text-slate-400">
                      <span>1 Aug</span>
                      <span>15 Aug</span>
                      <span>31 Aug</span>
                    </div>
                  </div>

                  {/* AI Insight */}
                  <div className="rounded-xl border border-green-100 bg-green-50/60 p-5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-600 text-xs font-bold text-white">
                        AI
                      </div>
                      <span className="text-sm font-semibold text-green-800">
                        ARTHA Insight
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold leading-6 text-slate-950">
                      Food spending increased 28%.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      You&apos;re spending approximately ₹1,800 more on food
                      compared with last month.
                    </p>

                    <button className="mt-5 text-sm font-semibold text-green-700 hover:text-green-800">
                      View details →
                    </button>
                  </div>
                </div>

                {/* Bottom */}
                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  {/* Budget */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">Budget Status</h3>
                      <span className="text-sm font-medium text-slate-500">
                        71%
                      </span>
                    </div>

                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[71%] rounded-full bg-green-600" />
                    </div>

                    <div className="mt-3 flex justify-between text-xs text-slate-500">
                      <span>₹21,400 spent</span>
                      <span>₹30,000 budget</span>
                    </div>
                  </div>

                  {/* Goal */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">Savings Goal</h3>
                      <span className="text-xs text-slate-500">
                        Dec 2026
                      </span>
                    </div>

                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        <p className="text-sm font-medium">New Laptop</p>
                        <p className="mt-1 text-xs text-slate-500">
                          ₹35,000 / ₹80,000
                        </p>
                      </div>

                      <span className="text-sm font-semibold text-green-600">
                        43.7%
                      </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[44%] rounded-full bg-green-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="product" className="border-y border-slate-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-green-600">WHY ARTHA</p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Your transactions tell a story.
              <br />
              ARTHA helps you understand it.
            </h2>

            <p className="mt-5 text-slate-600">
              Tracking numbers is easy. Understanding what those numbers mean
              and what to do next is where ARTHA helps.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <p className="text-sm font-semibold text-slate-500">
                Traditional tracking
              </p>

              <ul className="mt-6 space-y-4 text-sm text-slate-600">
                <li>✓ Record expenses</li>
                <li>✓ View numbers</li>
                <li>✓ Manually analyze</li>
                <li>✓ Guess where to save</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-green-100 bg-green-50/50 p-7">
              <p className="text-sm font-semibold text-green-700">
                With ARTHA
              </p>

              <ul className="mt-6 space-y-4 text-sm text-slate-700">
                <li>✓ Understand spending patterns</li>
                <li>✓ Detect important changes</li>
                <li>✓ Get personalized insights</li>
                <li>✓ Make better financial decisions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-green-600">FEATURES</p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              More than an expense tracker.
            </h2>

            <p className="mt-5 text-slate-600">
              Everything you need to understand your financial habits without
              unnecessary complexity.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Smart Categorization", "Automatically organize your expenses."],
              ["AI Financial Insights", "Understand important changes in your spending."],
              ["AI Assistant", "Ask questions about your actual financial data."],
              ["Smart Budgets", "Create realistic budgets based on your habits."],
              ["Savings Goals", "Track progress toward the things that matter."],
              ["Monthly Summary", "Understand your financial month at a glance."],
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-700">
                  ✦
                </div>

                <h3 className="mt-5 font-semibold">{title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section id="ai" className="bg-slate-950 px-6 py-20 text-white md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold text-green-400">
              ARTHA INTELLIGENCE
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Ask questions about your money.
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-slate-300">
              ARTHA connects natural language with your actual financial data,
              so you can ask questions without manually searching through
              transactions and charts.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex justify-end">
              <div className="max-w-xs rounded-xl bg-green-600 px-4 py-3 text-sm">
                Where did I spend the most this month?
              </div>
            </div>

            <div className="mt-5 max-w-sm rounded-xl border border-slate-800 bg-slate-950 p-4">
              <div className="text-xs font-semibold text-green-400">
                ARTHA
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Food was your highest discretionary category at ₹7,200, which
                is 23% higher than last month.
              </p>

              <div className="mt-4 rounded-lg bg-slate-900 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Food</span>
                  <span className="font-semibold text-white">₹7,200</span>
                </div>

                <div className="mt-2 h-1.5 rounded-full bg-slate-800">
                  <div className="h-full w-[72%] rounded-full bg-green-500" />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-xl border border-slate-800 px-4 py-3">
              <span className="flex-1 text-sm text-slate-500">
                Ask about your finances...
              </span>

              <button className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white">
                Send
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-green-600">HOW IT WORKS</p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Track. Understand. Improve.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              [
                "01",
                "Track",
                "Add your income and expenses in seconds.",
              ],
              [
                "02",
                "Understand",
                "ARTHA analyzes your financial patterns.",
              ],
              [
                "03",
                "Improve",
                "Get practical recommendations based on your data.",
              ],
            ].map(([number, title, description]) => (
              <div key={number} className="border-t border-slate-200 pt-6">
                <span className="text-sm font-bold text-green-600">
                  {number}
                </span>

                <h3 className="mt-4 text-xl font-semibold">{title}</h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-green-600 px-6 py-16 text-center text-white md:px-12">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Know where your money goes.
            <br />
            Know what to do next.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-green-50 md:text-base">
            Build better financial habits with personalized financial
            intelligence.
          </p>

          <button className="mt-8 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-50">
            Start for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-bold">ARTHA</div>
            <p className="mt-1 text-xs text-slate-500">
              Personal financial intelligence.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-xs text-slate-500">
            <a href="#product" className="hover:text-slate-950">
              Product
            </a>
            <a href="#features" className="hover:text-slate-950">
              Features
            </a>
            <a href="#ai" className="hover:text-slate-950">
              AI Assistant
            </a>
            <a href="#" className="hover:text-slate-950">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-950">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}