"use client";

import { DashboardShell } from "@/components/dashboard-shell";
import { ProtectedDashboard } from "@/components/protected-dashboard";
import { useAuth } from "@/context/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const todayShifts = [
  { label: "Shift A", time: "06:00 – 14:00", status: "Closed", color: "text-emerald-600" },
  { label: "Shift B", time: "14:00 – 22:00", status: "Open", color: "text-amber-600" },
];

const staff = [
  { name: "Ravi", role: "Nozzle operator", shift: "A" },
  { name: "Priya", role: "Cashier", shift: "B" },
  { name: "Imran", role: "Supervisor", shift: "A/B" },
];

export default function ManagerDashboardPage() {
  const { user, logout } = useAuth();
  return (
    <ProtectedDashboard dashboardRole="manager">
      <DashboardShell
        role="manager"
        title="Station manager dashboard"
        subtitle="Watch today's shifts, staff and closing discipline."
        userEmail={user?.email}
        userName={user?.full_name ?? undefined}
        onLogout={logout}
      >
      <div id="summary" className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s volume</CardTitle>
            <CardDescription>Across all nozzles and grades.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-2xl font-semibold text-slate-900">38,420 L</p>
            <p className="mt-1 text-[11px] text-emerald-600">+4.2% vs last Tuesday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Estimated shrinkage</CardTitle>
            <CardDescription>Relative to calibrated dip readings.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-2xl font-semibold text-slate-900">0.43%</p>
            <p className="mt-1 text-[11px] text-amber-600">Near alert band (0.5%)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Bank-Go match</CardTitle>
            <CardDescription>Card + UPI vs deposit for yesterday.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-2xl font-semibold text-slate-900">100%</p>
            <p className="mt-1 text-[11px] text-emerald-600">No variance detected</p>
          </CardContent>
        </Card>
      </div>

      <div id="entities" className="grid gap-4 md:grid-cols-[1.1fr,0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Shift control</CardTitle>
            <CardDescription>Today&apos;s shifts and closing discipline.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayShifts.map((shift) => (
              <div
                key={shift.label}
                className="flex items-center justify-between rounded-xl border border-border/70 bg-slate-50 px-3 py-2.5 text-xs sm:text-[13px]"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    {shift.label} · {shift.time}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Nozzles must close and sync within 30 minutes of cut-off.
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`text-xs font-semibold ${shift.color}`}>
                    {shift.status}
                  </span>
                  <Button size="sm" variant="outline" className="h-7 px-2 text-[11px]">
                    View details
                  </Button>
                </div>
              </div>
            ))}
            <Button size="sm" className="mt-1 text-xs">
              Record manual adjustment
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Staff on duty</CardTitle>
            <CardDescription>Who is responsible for data this shift.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-slate-800 sm:text-[13px]">
            {staff.map((person) => (
              <div
                key={person.name}
                className="flex items-center justify-between rounded-xl border border-border/70 bg-white px-3 py-2"
              >
                <div>
                  <p className="font-semibold text-slate-900">{person.name}</p>
                  <p className="text-[11px] text-slate-500">{person.role}</p>
                </div>
                <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] text-slate-600">
                  Shift {person.shift}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div id="activity" className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tasks for today</CardTitle>
            <CardDescription>Quick checklist before closing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-slate-700 sm:text-[13px]">
            <p>□ Confirm tank dips and update readings in VAMI.</p>
            <p>□ Match physical cash with &quot;Cash in hand&quot; widget.</p>
            <p>□ Verify UPI settlement for yesterday&apos;s late payments.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Exceptions</CardTitle>
            <CardDescription>Items that need owner attention.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-slate-700 sm:text-[13px]">
            <p>• Two nozzles exceeded evaporation tolerance last week.</p>
            <p>• One manual cash correction pending owner approval.</p>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
    </ProtectedDashboard>
  );
}

