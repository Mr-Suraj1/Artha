"use client";

import { useSyncExternalStore } from "react";

export function createLocalCollection<T>(key: string) {
  const empty: T[] = [];
  let cachedValue: string | null = null;
  let cachedRecords = empty;

  function storageKey() {
    const account = document.cookie.match(/(?:^|;\s*)artha_workspace=([a-f0-9]{32})(?:;|$)/)?.[1];
    return account ? `${key}.${account}` : key;
  }

  function read(): T[] {
    const value = window.localStorage.getItem(storageKey());
    if (value === cachedValue) return cachedRecords;
    cachedValue = value;
    try {
      const records: unknown = JSON.parse(value ?? "null");
      cachedRecords = Array.isArray(records) ? records : empty;
    } catch {
      cachedRecords = empty;
    }
    return cachedRecords;
  }

  function subscribe(notify: () => void) {
    function onStorage(event: StorageEvent) {
      if (event.key === storageKey() || event.key === null) notify();
    }
    window.addEventListener("storage", onStorage);
    window.addEventListener(key, notify);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(key, notify);
    };
  }

  return {
    useRecords(enabled = true) {
      return useSyncExternalStore(enabled ? subscribe : () => () => undefined, enabled ? read : () => empty, () => empty);
    },
    update(change: (records: T[]) => T[]) {
      window.localStorage.setItem(storageKey(), JSON.stringify(change(read())));
      window.dispatchEvent(new Event(key));
    },
  };
}
