"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bot, Layers3, LayoutDashboard, Settings, Target, Wallet, X, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sidebar as SidebarFrame, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";

const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Transactions", href: "/transactions", icon: Receipt },
  { label: "Budgets", href: "/budgets", icon: Wallet },
  { label: "Savings Goals", href: "/savings-goals", icon: Target },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Finance Assistant", href: "/ai-assistant", icon: Bot },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();
  const close = () => { if (isMobile) setOpenMobile(false); };

  return (
    <SidebarFrame collapsible="icon">
      <SidebarHeader className="p-3">
        <div className="flex items-center justify-between gap-2">
          <Link href="/dashboard" onClick={close} aria-label="ARTHA dashboard" className="flex items-center gap-2 rounded-lg font-bold group-data-[collapsible=icon]:mx-auto">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"><Layers3 className="size-4" /></span>
            <span className="group-data-[collapsible=icon]:hidden">ARTHA</span>
          </Link>
          {isMobile && <Button type="button" variant="ghost" size="icon" aria-label="Close navigation menu" onClick={close}><X /></Button>}
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2 py-3">
        <nav aria-label="Primary navigation">
          <SidebarMenu>
            {navigation.map(({ label, href, icon: Icon }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton isActive={pathname === href} tooltip={label} render={<Link href={href} aria-current={pathname === href ? "page" : undefined} aria-label={label} onClick={close} />} className="h-10">
                  <Icon /> <span>{label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </nav>
      </SidebarContent>
    </SidebarFrame>
  );
}