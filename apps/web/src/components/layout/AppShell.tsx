"use client";

import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useWorkspaceStatus } from "@/lib/workspace-provider";
import { WorkspaceSkeleton } from "@/components/ui/workspace-skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type AppShellProps = {
  children: React.ReactNode;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
};

export function AppShell({ children, ...header }: AppShellProps) {
  const workspace = useWorkspaceStatus();
  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar />
        <SidebarInset className="min-w-0 bg-background">
          <Header {...header} />
          {workspace?.loading ? <WorkspaceSkeleton label="Loading your workspace" /> : workspace?.error ? (
            <Alert variant="destructive" className="m-5 w-auto">
              <AlertTitle>{workspace.error}</AlertTitle>
              <AlertDescription><Button variant="outline" size="sm" onClick={workspace.retry}>Retry</Button></AlertDescription>
            </Alert>
          ) : <div className="workspace-enter">{children}</div>}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
