"use client";

import { ReactNode } from "react";
import { Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { DashboardSidebar, type DashboardRole, type AdminTab } from "@/components/dashboard-sidebar";

const roleConfig: Record<
  DashboardRole,
  { label: string; accent: string; description: string }
> = {
  admin: {
    label: "Organization Admin",
    accent: "bg-primary/10 text-primary",
    description: "Create organizations, pump owners and managers.",
  },
  manager: {
    label: "Station Manager",
    accent: "bg-emerald-50 text-emerald-700",
    description: "Run daily shifts and keep shrinkage under control.",
  },
  pump: {
    label: "Pump Owner",
    accent: "bg-sky-50 text-sky-700",
    description: "See margin, cash and leakage across your network.",
  },
};

export interface DashboardShellProps {
  role: DashboardRole;
  title: string;
  subtitle: string;
  children: ReactNode;
  userEmail?: string;
  userName?: string;
  onLogout?: () => void;
  /** Admin only: sidebar tab state */
  activeAdminTab?: AdminTab;
  onAdminTabChange?: (tab: AdminTab) => void;
}

export function DashboardShell({
  role,
  title,
  subtitle,
  children,
  userEmail,
  userName,
  onLogout,
  activeAdminTab,
  onAdminTabChange,
}: DashboardShellProps) {
  const roleMeta = roleConfig[role];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <DashboardSidebar
        role={role}
        userEmail={userEmail}
        userName={userName}
        onLogout={onLogout}
        activeAdminTab={activeAdminTab}
        onAdminTabChange={onAdminTabChange}
      />

      <main className="min-h-0 flex-1 overflow-auto">
        <div className="mx-auto w-full max-w-none px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="rounded-2xl border border-border/60 bg-white/90 px-4 py-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:px-6 sm:py-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                  {title}
                </h1>
                <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                  {subtitle}
                </p>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 sm:text-xs">
                <div
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1",
                    roleMeta.accent,
                  )}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  <span>{roleMeta.label}</span>
                </div>
                <span className="rounded-full bg-slate-50 px-2.5 py-1">
                  VAMI Demo Network
                </span>
              </div>
            </div>
          </div>

          <section className="mt-6 space-y-6">{children}</section>
        </div>
      </main>
    </div>
  );
}
