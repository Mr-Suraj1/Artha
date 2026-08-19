"use client";

import { useState } from "react";

const suggestions = [
  "Analyze my savings rate",
  "Should I increase my budget?",
  "Check my goal progress",
  "Review my top expenses",
];

export default function AIAssistantPage() {
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#07152f]">
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-20 h-[88px] border-b border-[#e2e8e5] bg-white">
        <div className="ml-[277px] flex h-full items-center justify-between px-8">
          <div className="flex h-11 w-[355px] items-center rounded-xl border border-[#dce5e1] px-4 text-sm text-[#8a98a8]">
            <span className="mr-3">⌕</span>
            Search transactions...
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
              className="flex h-12 items-center gap-4 rounded-xl px-4 text-[#52657e]"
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
            className="mt-5 flex h-12 items-center justify-between rounded-xl bg-[#e9f9ef] px-4 font-medium text-[#008f43]"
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
      <main className="ml-[277px] flex min-h-screen flex-col pt-[88px]">
        <div className="flex flex-1 flex-col px-11 py-10">
          {/* Heading */}
          <div>
            <div className="mb-2 text-sm text-[#718198]">
              Intelligence / AI Assistant
            </div>

            <h2 className="font-serif text-[43px] font-bold tracking-tight">
              AI Assistant
            </h2>

            <p className="mt-2 text-[15px] text-[#718198]">
              Your personal financial intelligence, powered by ARTHA.
            </p>
          </div>

          {/* Chat Area */}
          <div className="mt-8 flex flex-1 flex-col rounded-2xl border border-[#dfe7e4] bg-white">
            {/* Assistant Header */}
            <div className="flex items-center justify-between border-b border-[#e5ebe8] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00a94f] text-lg text-white">
                  ✣
                </div>

                <div>
                  <p className="font-semibold">Artha AI</p>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#00a94f]" />
                    <span className="text-xs text-[#8290a2]">
                      Financial Assistant
                    </span>
                  </div>
                </div>
              </div>

              <button className="rounded-lg border border-[#dce5e1] px-4 py-2 text-sm text-[#52657e]">
                New conversation
              </button>
            </div>

            {/* Conversation */}
            <div className="flex flex-1 flex-col px-8 py-8">
              {/* User message */}
              <div className="ml-auto max-w-[620px] rounded-2xl rounded-tr-sm bg-[#f1f5f3] px-5 py-4 text-sm leading-6 text-[#52657e]">
                How much did I spend on food this month compared to last?
              </div>

              <div className="mt-6 flex max-w-[780px] gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e3f8eb] text-sm text-[#00a94f]">
                  ✣
                </div>

                <div className="rounded-2xl rounded-tl-sm border border-[#dfe7e4] bg-white px-6 py-5 shadow-sm">
                  <p className="text-[15px] leading-7 text-[#52657e]">
                    You&apos;ve spent{" "}
                    <span className="font-semibold text-[#07152f]">
                      ₹7,200
                    </span>{" "}
                    on food so far this month. That&apos;s{" "}
                    <span className="font-semibold text-[#e25555]">
                      32% higher
                    </span>{" "}
                    than last month&apos;s average of ₹5,400.
                  </p>

                  {/* Comparison */}
                  <div className="mt-5 rounded-xl bg-[#f5f8f7] p-4">
                    <div className="flex items-center justify-between text-xs text-[#718198]">
                      <span>Food Expenditure</span>

                      <span className="rounded-full bg-[#fff0ef] px-2 py-1 font-semibold text-[#e25555]">
                        +32%
                      </span>
                    </div>

                    <div className="mt-5 space-y-4">
                      <CompareBar
                        label="Last Month"
                        value="₹5,400"
                        width="75%"
                        muted
                      />

                      <CompareBar
                        label="This Month"
                        value="₹7,200"
                        width="100%"
                      />
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-6 text-[#718198]">
                    Most of this increase comes from three larger transactions
                    at restaurants and food delivery services.
                  </p>

                  <button className="mt-4 text-sm font-semibold text-[#008f43]">
                    View food transactions →
                  </button>
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="border-t border-[#e5ebe8] px-6 py-4">
              <div className="flex flex-wrap gap-2">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => setMessage(item)}
                    className="rounded-full border border-[#dce5e1] bg-white px-4 py-2 text-xs font-medium text-[#52657e] transition hover:border-[#00a94f] hover:text-[#008f43]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="px-6 pb-6">
              <div className="flex items-center gap-3 rounded-xl border border-[#cfdad5] bg-white px-4 py-2.5 focus-within:border-[#00a94f]">
                <button className="text-lg text-[#8290a2]">＋</button>

                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about your finances..."
                  className="flex-1 bg-transparent text-sm text-[#07152f] outline-none placeholder:text-[#9aa6b5]"
                />

                <button
                  onClick={() => setMessage("")}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00a94f] text-white"
                >
                  ↑
                </button>
              </div>

              <p className="mt-3 text-center text-[11px] text-[#9aa6b5]">
                Artha AI can make mistakes. Consider verifying important
                financial information.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function CompareBar({
  label,
  value,
  width,
  muted,
}: {
  label: string;
  value: string;
  width: string;
  muted?: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs">
        <span className="text-[#718198]">{label}</span>
        <span className="font-medium text-[#52657e]">{value}</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-[#e1e8e5]">
        <div
          className={`h-full rounded-full ${
            muted ? "bg-[#cbd2d8]" : "bg-[#00a94f]"
          }`}
          style={{ width }}
        />
      </div>
    </div>
  );
}