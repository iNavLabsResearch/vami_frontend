"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Fuel,
  LayoutDashboard,
  Building2,
  Users,
  UserCog,
  Bell,
  FileText,
  Activity,
  Settings,
  ChevronUp,
  ChevronLeft,
  Search,
  Wallet,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type DashboardRole = "admin" | "manager" | "pump";

export type AdminTab = "dashboard" | "organisations" | "pump-owners" | "managers" | "notifications";

interface DashboardSidebarProps {
  role: DashboardRole;
  userEmail?: string;
  userName?: string;
  onLogout?: () => void;
  /** Admin only: current tab and change handler */
  activeAdminTab?: AdminTab;
  onAdminTabChange?: (tab: AdminTab) => void;
}

const navSections: { title: string; items: { label: string; href: string; icon: typeof LayoutDashboard }[] }[] = [
  {
    title: "Overview",
    items: [
      { label: "Summary", href: "#summary", icon: LayoutDashboard },
      { label: "Records", href: "#entities", icon: FileText },
      { label: "Activity", href: "#activity", icon: Activity },
    ],
  },
  {
    title: "Network",
    items: [
      { label: "Stations", href: "#entities", icon: Building2 },
      { label: "People", href: "#entities", icon: Users },
    ],
  },
  {
    title: "General",
    items: [
      { label: "Settings", href: "#settings", icon: Settings },
    ],
  },
];

export function DashboardSidebar({ role, userEmail, userName, onLogout, activeAdminTab, onAdminTabChange }: DashboardSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const isAdmin = role === "admin";

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <aside
      className={cn(
        "flex h-screen shrink-0 flex-col border-r border-border/60 bg-white transition-[width] duration-200 overflow-hidden",
        collapsed ? "w-[72px]" : "w-64",
      )}
    >
      {/* Top: Logo + collapse */}
      <div className="flex h-14 items-center justify-between border-b border-border/60 px-3">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
            <Fuel className="h-4 w-4" />
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-tight text-slate-900">
                VAMI
              </span>
              <span className="block truncate text-[11px] font-medium text-slate-500">
                Financial Integrity
              </span>
            </div>
          )}
        </Link>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronUp className="h-4 w-4 rotate-90" />
          </button>
          <button
            type="button"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Back"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="border-b border-border/60 p-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <Input
              ref={searchInputRef}
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 pl-8 pr-8 text-sm"
            />
            <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border/80 bg-muted/60 px-1.5 text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </div>
        </div>
      )}

      {/* Nav sections */}
      <nav className="min-h-0 flex-1 overflow-y-auto p-2">
        {isAdmin && !collapsed && activeAdminTab !== undefined && onAdminTabChange ? (
          <Tabs value={activeAdminTab} onValueChange={(v) => onAdminTabChange(v as AdminTab)} className="w-full" orientation="vertical">
            <TabsList variant="default" className="flex flex-col h-auto w-full gap-0.5 bg-transparent p-0">
              <TabsTrigger value="dashboard" className="w-full justify-start gap-2 rounded-lg border border-transparent bg-transparent px-3 py-2.5 text-left text-sm font-medium text-black data-[state=active]:border-[#010899]/20 data-[state=active]:bg-[#010899]/10 data-[state=active]:text-[#010899] data-[state=active]:shadow-sm [&[data-state=active]_svg]:text-[#010899]">
                <LayoutDashboard className="h-4 w-4 shrink-0 text-slate-700" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="organisations" className="w-full justify-start gap-2 rounded-lg border border-transparent bg-transparent px-3 py-2.5 text-left text-sm font-medium text-black data-[state=active]:border-[#010899]/20 data-[state=active]:bg-[#010899]/10 data-[state=active]:text-[#010899] data-[state=active]:shadow-sm [&[data-state=active]_svg]:text-[#010899]">
                <Building2 className="h-4 w-4 shrink-0 text-slate-700" />
                Organisations
              </TabsTrigger>
              <TabsTrigger value="pump-owners" className="w-full justify-start gap-2 rounded-lg border border-transparent bg-transparent px-3 py-2.5 text-left text-sm font-medium text-black data-[state=active]:border-[#010899]/20 data-[state=active]:bg-[#010899]/10 data-[state=active]:text-[#010899] data-[state=active]:shadow-sm [&[data-state=active]_svg]:text-[#010899]">
                <Users className="h-4 w-4 shrink-0 text-slate-700" />
                Pump owners
              </TabsTrigger>
              <TabsTrigger value="managers" className="w-full justify-start gap-2 rounded-lg border border-transparent bg-transparent px-3 py-2.5 text-left text-sm font-medium text-black data-[state=active]:border-[#010899]/20 data-[state=active]:bg-[#010899]/10 data-[state=active]:text-[#010899] data-[state=active]:shadow-sm [&[data-state=active]_svg]:text-[#010899]">
                <UserCog className="h-4 w-4 shrink-0 text-slate-700" />
                Managers
              </TabsTrigger>
              <TabsTrigger value="notifications" className="w-full justify-start gap-2 rounded-lg border border-transparent bg-transparent px-3 py-2.5 text-left text-sm font-medium text-black data-[state=active]:border-[#010899]/20 data-[state=active]:bg-[#010899]/10 data-[state=active]:text-[#010899] data-[state=active]:shadow-sm [&[data-state=active]_svg]:text-[#010899]">
                <Bell className="h-4 w-4 shrink-0 text-slate-700" />
                Notifications
              </TabsTrigger>
            </TabsList>
          </Tabs>
        ) : !isAdmin && (
        <>
        {navSections.map((section) => (
          <div key={section.title} className="mb-4">
            {!collapsed && (
              <p className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                {section.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0 text-slate-500" />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        </>
        )}
      </nav>

      {/* Bottom: Balance + User */}
      <div className="border-t border-border/60 p-2">
        {!collapsed && (
          <div className="mb-2 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-slate-500" />
              <span className="text-[11px] font-medium text-slate-600">Balance</span>
            </div>
            <span className="text-xs font-semibold text-slate-900">—</span>
          </div>
        )}
        <div className="flex items-center gap-2 rounded-lg px-2 py-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <span className="text-xs font-semibold">
              {(userName || userEmail || "U")[0].toUpperCase()}
            </span>
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-slate-900">
                {userName || "User"}
              </p>
              <p className="truncate text-[11px] text-slate-500">{userEmail || "—"}</p>
            </div>
          )}
        </div>
        {!collapsed && onLogout && (
          <Button
            variant="ghost"
            size="sm"
            className="mt-1 w-full justify-start gap-2 text-xs text-slate-600"
            onClick={onLogout}
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </Button>
        )}
      </div>
    </aside>
  );
}
