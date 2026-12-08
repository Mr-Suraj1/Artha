"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type ToastAction = { label: string; onClick: () => void };
type ToastData = { id: string; title: string; description: string; action?: ToastAction };
type ToastContextValue = { toast: (data: Omit<ToastData, "id">) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const toast = useCallback((data: Omit<ToastData, "id">) => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current.slice(-2), { ...data, id }]);
    window.setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), 5000);
  }, []);
  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div aria-live="polite" aria-label="Notifications" className="fixed bottom-5 right-5 z-[60] flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-3">
        {toasts.map((item) => (
          <div key={item.id} role="status" className="rounded-[14px] border border-border bg-surface-elevated p-4 text-foreground shadow-2xl">
            <p className="text-sm font-semibold">{item.title}</p>
            <div className="mt-1 flex items-end justify-between gap-4">
              <p className="text-xs leading-5 text-muted-foreground">{item.description}</p>
              {item.action ? <button type="button" onClick={() => { item.action?.onClick(); setToasts((current) => current.filter((toastItem) => toastItem.id !== item.id)); }} className="shrink-0 text-xs font-semibold text-success hover:text-green-bright">{item.action.label}</button> : null}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}

export function Toast({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-[14px] border border-border bg-surface-elevated p-4 text-foreground", className)} {...props} />;
}
