import type { Budget } from "./plans";
import { categories } from "./transactions";
import { formatCurrency } from "./utils";

export type BudgetChange = { budget: Budget; limit: number };

const money = String.raw`(?:₹|INR\s*|Rs\.?\s*)?([\d,]+(?:\.\d{1,2})?)`;
const destination = new RegExp(String.raw`\b(?:to|se)\s*${money}(?![\d.,])`, "i");
const amount = new RegExp(money, "gi");

export function proposeBudgetChange(prompt: string, budgets: Budget[], defaultMonth: string):
  { reply: string; change?: BudgetChange } | undefined {
  const query = prompt.toLowerCase();
  if (!/\b(?:budget|budegt|limit)\b/.test(query) ||
      !/\b(?:update|change|increase|decrease|raise|lower|set|make|kar|krde|karde|badha|ghata)\b/.test(query) &&
      !/\b(?:kar|kr|karna)\s*(?:de|do|dijiye)\b/.test(query)) return;
  const month = /\b\d{4}-(?:0[1-9]|1[0-2])\b/.exec(query)?.[0] ?? defaultMonth;
  const text = query.replace(/\b\d{4}-(?:0[1-9]|1[0-2])\b/g, "");
  if (/\bby\s+(?:₹|rs\.?\s*)?\d|[-−]\s*(?:₹\s*)?\d|\d\s*(?:k|lakh|crore|thousand)\b|\.\d{3,}/.test(text)) {
    return { reply: "Tell me the new total limit, for example: set Food budget to ₹2,000." };
  }
  const numbers = Array.from(text.matchAll(amount), (match) => Number(match[1].replaceAll(",", "")));
  const explicit = destination.exec(text)?.[1];
  const limit = explicit ? Number(explicit.replaceAll(",", "")) : numbers.at(-1);
  if (!limit || !Number.isFinite(limit) || limit <= 0 || !Number.isSafeInteger(Math.round(limit * 100))) {
    return { reply: "Enter a positive budget limit, for example: update Food budget to ₹2,000." };
  }
  const named = categories.filter((category) => new RegExp(`\\b${category}\\b`, "i").test(text));
  if (named.length > 1) return { reply: "I can update one category at a time. Which budget should I change?" };
  let matches = budgets.filter((budget) => budget.month === month && (!named.length || budget.category === named[0]));
  if (numbers.length > 1) matches = matches.filter((budget) => budget.limit === numbers[0]);
  if (!matches.length) return { reply: `I couldn’t find a matching budget for ${month}. Check the category and current limit on the Budgets page.` };
  if (matches.length > 1) return { reply: `Which budget should I update? ${matches.map((budget) => budget.category).join(", ")}.` };
  const [budget] = matches;
  if (budget.limit === limit) return { reply: `${budget.category} already has a ${formatCurrency(limit)} limit for ${month}.` };
  return { reply: `Change ${budget.category} for ${month} from ${formatCurrency(budget.limit)} to ${formatCurrency(limit)}?`, change: { budget, limit } };
}
