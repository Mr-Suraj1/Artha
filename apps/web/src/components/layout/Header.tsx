"use client";

import Link from "next/link";
import { useSidebar } from "@/components/ui/sidebar";
import { CalendarDays, CircleUserRound, Layers3, Menu, Plus, Search } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type HeaderProps = {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
};

export function Header({
  searchValue = "", onSearchChange, searchPlaceholder = "Search transactions",
}: HeaderProps) {
  const { toggleSidebar, open, openMobile, isMobile } = useSidebar();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-card/95 px-3 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <Button type="button" variant="ghost" size="icon" aria-label={isMobile ? "Open navigation menu" : "Toggle sidebar"} aria-expanded={isMobile ? openMobile : open} onClick={toggleSidebar}>
          <Menu />
        </Button>
        <Link href="/dashboard" className="flex items-center gap-2 font-bold tracking-tight lg:hidden"><Layers3 className="size-4 text-primary" />ARTHA</Link>
        {onSearchChange ? (
          <label className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input aria-label={searchPlaceholder} value={searchValue} onChange={(event) => onSearchChange(event.target.value)} placeholder={searchPlaceholder} className="h-10 w-64 pl-9" />
          </label>
        ) : <span className="hidden text-sm font-medium text-muted-foreground lg:inline">Personal workspace</span>}
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        {!onSearchChange && <Link href="/transactions?add=1" className={buttonVariants({ size: "sm" })} aria-label="Add transaction"><Plus /><span className="hidden sm:inline">Add transaction</span></Link>}
        <Link href="/analytics" className={buttonVariants({ variant: "ghost", size: "icon" })} aria-label="Open monthly analytics" title="Monthly analytics"><CalendarDays /></Link>
        <Link href="/settings" className={buttonVariants({ variant: "ghost", size: "icon" })} aria-label="Account settings" title="Account settings"><CircleUserRound /></Link>
      </div>
    </header>
  );
}
