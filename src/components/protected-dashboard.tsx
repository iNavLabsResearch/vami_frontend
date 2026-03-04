"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth, dashboardPathForRole } from "@/context/auth-context";
import type { User } from "@/lib/api";
import type { DashboardRole } from "@/components/dashboard-sidebar";

const roleToDashboard: Record<User["role"], DashboardRole> = {
  software_owner: "admin",
  pump_owner: "pump",
  branch_manager: "manager",
};

const dashboardToRole: Record<DashboardRole, User["role"]> = {
  admin: "software_owner",
  pump: "pump_owner",
  manager: "branch_manager",
};

export function ProtectedDashboard({
  dashboardRole,
  children,
}: {
  dashboardRole: DashboardRole;
  children: ReactNode;
}) {
  const { token, user, loading } = useAuth();
  const router = useRouter();
  const requiredRole = dashboardToRole[dashboardRole];

  useEffect(() => {
    if (loading) return;
    if (!token || !user) {
      router.replace("/login");
      return;
    }
    if (user.role !== requiredRole) {
      router.replace(dashboardPathForRole(user.role));
    }
  }, [loading, token, user, requiredRole, router]);

  if (loading || !token || !user || user.role !== requiredRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-sm text-slate-500">Loading…</div>
      </div>
    );
  }

  return <>{children}</>;
}

export function getDashboardRoleFromUser(user: User): DashboardRole {
  return roleToDashboard[user.role];
}
