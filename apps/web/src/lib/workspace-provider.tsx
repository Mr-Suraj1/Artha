"use client";

import { useAuth } from "@clerk/nextjs";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { emptyWorkspace, workspaceKeys, type Snapshot, type WorkspaceData, type WorkspaceKey } from "./workspace-data";

type Workspace = {
  data: WorkspaceData;
  loading: boolean;
  error: string;
  retry: () => void;
  save: (key: WorkspaceKey, change: (records: unknown[]) => unknown[]) => Promise<void>;
};
const WorkspaceContext = createContext<Workspace | null>(null);

async function readResponse<T>(response: Response): Promise<T> {
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || "Could not reach the workspace.");
  return body;
}

function loadWorkspace(signal?: AbortSignal) {
  return fetch("/api/workspace", { cache: "no-store", signal }).then(readResponse<WorkspaceData>);
}

export function HostedWorkspaceProvider({ children }: { children: ReactNode }) {
  const { userId } = useAuth();
  return <WorkspaceSession key={userId ?? "signed-out"} userId={userId ?? null}>{children}</WorkspaceSession>;
}

function WorkspaceSession({ userId, children }: { userId: string | null; children: ReactNode }) {
  const [data, setData] = useState(emptyWorkspace);
  const [loading, setLoading] = useState(Boolean(userId));
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const latest = useRef(emptyWorkspace);

  function commit(incoming: Partial<WorkspaceData>) {
    const merged = { ...latest.current };
    for (const key of workspaceKeys) {
      const snapshot = incoming[key];
      if (snapshot && snapshot.revision >= merged[key].revision) merged[key] = snapshot;
    }
    latest.current = merged;
    setData(merged);
  }

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    loadWorkspace(controller.signal).then((incoming) => {
      if (!controller.signal.aborted) {
        commit(incoming);
        setLoading(false);
      }
    }).catch(() => {
      if (!controller.signal.aborted) {
        setError("Could not load your workspace from Atlas.");
        setLoading(false);
      }
    });
    return () => controller.abort();
  }, [attempt, userId]);

  async function save(key: WorkspaceKey, change: (records: unknown[]) => unknown[]) {
    if (!userId) throw new Error("Sign in to save changes.");
    for (let retry = 0; retry < 3; retry++) {
      const previous = latest.current[key];
      const records = change(previous.records);
      if (records === previous.records) return;
      const response = await fetch("/api/workspace", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, revision: previous.revision, records }),
      });
      if (response.status === 409) {
        commit(await loadWorkspace());
        continue;
      }
      commit({ [key]: await readResponse<Snapshot>(response) });
      return;
    }
    throw new Error("The workspace changed in another tab. Try saving again.");
  }

  return <WorkspaceContext.Provider value={{
    data, loading, error, save,
    retry() { setLoading(true); setError(""); setAttempt((count) => count + 1); },
  }}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspaceStatus() {
  return useContext(WorkspaceContext);
}
