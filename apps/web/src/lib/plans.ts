"use client";

import { createLocalCollection } from "./local-collection";
import type { Category } from "./transactions";

export type Budget = { month: string; category: Category; limit: number };
export type SavingsGoal = { id: string; name: string; target: number; saved: number; deadline: string };

export const { useRecords: useBudgets, update: updateBudgets } =
  createLocalCollection<Budget>("artha.budgets.v1");
export const { useRecords: useGoals, update: updateGoals } =
  createLocalCollection<SavingsGoal>("artha.goals.v1");
