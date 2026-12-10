export const workspaceKeys = ["transactions", "budgets", "goals", "conversations"] as const;
export type WorkspaceKey = (typeof workspaceKeys)[number];
export type Snapshot = { revision: number; records: unknown[] };
export type WorkspaceData = Record<WorkspaceKey, Snapshot>;

export const emptyWorkspace: WorkspaceData = {
  transactions: { revision: 0, records: [] },
  budgets: { revision: 0, records: [] },
  goals: { revision: 0, records: [] },
  conversations: { revision: 0, records: [] },
};

export const categories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Education", "Other"] as const;
