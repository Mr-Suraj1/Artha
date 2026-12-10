"use client";

import { createLocalCollection } from "./local-collection";
import type { WorkspaceKey } from "./workspace-data";
import { useWorkspaceStatus } from "./workspace-provider";

export function createWorkspaceCollection<T>(key: WorkspaceKey, localKey: string) {
  const local = createLocalCollection<T>(localKey);
  return {
    useRecords() {
      const hosted = useWorkspaceStatus();
      const records = local.useRecords(!hosted);
      return hosted ? hosted.data[key].records as T[] : records;
    },
    useUpdate() {
      const hosted = useWorkspaceStatus();
      return async (change: (records: T[]) => T[]) => {
        if (hosted) await hosted.save(key, (records) => change(records as T[]));
        else local.update(change);
      };
    },
  };
}
