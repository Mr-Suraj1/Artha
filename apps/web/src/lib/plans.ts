"use client";

import { createWorkspaceCollection } from "./workspace-collection";
import type { Category } from "./transactions";

export type Budget = { month: string; category: Category; limit: number };
export type SavingsGoal = { id: string; name: string; target: number; saved: number; deadline: string };

export const { useRecords: useBudgets, useUpdate: useUpdateBudgets } =
  createWorkspaceCollection<Budget>("budgets", "artha.budgets.v1");
export const { useRecords: useGoals, useUpdate: useUpdateGoals } =
  createWorkspaceCollection<SavingsGoal>("goals", "artha.goals.v1");
