import { z } from "zod";
import { categories, workspaceKeys } from "./workspace-data";

const id = z.uuid();
const cash = z.number().nonnegative().max(1_000_000_000_000)
  .refine((amount) => amount === Math.round(amount * 100) / 100);
const positiveCash = cash.refine((amount) => amount >= 0.01);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const budget = z.object({ month, category: z.enum(categories), limit: positiveCash });
const records = {
  transactions: z.object({
    id, type: z.enum(["income", "expense"]), amount: positiveCash,
    description: z.string().trim().min(1).max(1000), category: z.enum(categories),
    date: z.iso.date(), createdAt: z.iso.datetime(),
  }).array().max(20_000).refine((items) => new Set(items.map((item) => item.id)).size === items.length),
  budgets: budget.array().max(10_000).refine((items) =>
    new Set(items.map((item) => `${item.month}:${item.category}`)).size === items.length),
  goals: z.object({ id, name: z.string().trim().min(1).max(100), target: positiveCash, saved: cash, deadline: z.iso.date() })
    .array().max(5000).refine((items) => new Set(items.map((item) => item.id)).size === items.length),
  conversations: z.object({
    id, title: z.string().min(1).max(80),
    turns: z.object({
      id, prompt: z.string().min(1).max(500), reply: z.string().max(50_000),
      change: z.object({ budget, limit: positiveCash }).optional(),
      result: z.object({ text: z.string().max(500), month: month.optional() }).optional(),
    }).array().max(2000),
  }).array().max(500).refine((items) => new Set(items.map((item) => item.id)).size === items.length),
};

export const workspaceWrite = z.object({
  key: z.enum(workspaceKeys),
  revision: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER - 1),
  records: z.array(z.unknown()),
});

export function validateRecords(key: keyof typeof records, data: unknown[]) {
  return records[key].safeParse(data);
}
