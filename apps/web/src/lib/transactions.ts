"use client";

import { createLocalCollection } from "./local-collection";

export const categories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Education", "Other"] as const;
export type Category = (typeof categories)[number];
export type TransactionType = "expense" | "income";
export type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: Category;
  date: string;
  createdAt: string;
};

export const { useRecords: useTransactions, update: updateTransactions } =
  createLocalCollection<Transaction>("artha.transactions.v1");

export function transactionTotals(transactions: Transaction[]) {
  let income = 0;
  let expenses = 0;
  for (const transaction of transactions) {
    const amount = Math.round(transaction.amount * 100);
    if (transaction.type === "income") income += amount;
    else expenses += amount;
  }
  return { income: income / 100, expenses: expenses / 100, balance: (income - expenses) / 100 };
}
