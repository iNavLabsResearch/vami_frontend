"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { ProtectedDashboard } from "@/components/protected-dashboard";
import { useAuth } from "@/context/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, PieChart, Pie, Cell } from "recharts";

const branches = [
  { name: "Ring Road", shrinkage: "0.38%", cashVariance: "₹ 0", alerts: 0 },
  { name: "Highway", shrinkage: "0.61%", cashVariance: "₹ 7,200", alerts: 2 },
  { name: "City Center", shrinkage: "0.44%", cashVariance: "₹ 0", alerts: 0 },
];

const shrinkageSeries = [
  { day: "Mon", value: 0.46 },
  { day: "Tue", value: 0.43 },
  { day: "Wed", value: 0.52 },
  { day: "Thu", value: 0.48 },
  { day: "Fri", value: 0.39 },
  { day: "Sat", value: 0.44 },
  { day: "Sun", value: 0.41 },
];

const paymentMix = [
  { type: "Cash", value: 42 },
  { type: "UPI", value: 33 },
  { type: "Card", value: 25 },
];

const shrinkageConfig = {
  value: { label: "Shrinkage", color: "#010899" },
} satisfies ChartConfig;

const paymentConfig = {
  cash: { label: "Cash", color: "#010899" },
  upi: { label: "UPI", color: "#4f46e5" },
  card: { label: "Card", color: "#0ea5e9" },
} satisfies ChartConfig;

const costOverTimeData = [
  { date: "Feb 02", cost: 0 },
  { date: "Feb 05", cost: 0 },
  { date: "Feb 08", cost: 0 },
  { date: "Feb 11", cost: 12 },
  { date: "Feb 14", cost: 18 },
  { date: "Feb 17", cost: 22 },
  { date: "Feb 20", cost: 85 },
  { date: "Feb 23", cost: 108 },
  { date: "Feb 26", cost: 28 },
  { date: "Mar 01", cost: 15 },
];

const costChartConfig = {
  cost: { label: "Cost", color: "hsl(24 95% 53%)" },
} satisfies ChartConfig;

export default function PumpDashboardPage() {
  const { user, logout } = useAuth();
  return (
    <ProtectedDashboard dashboardRole="pump">
      <DashboardShell
        role="pump"
        title="Owner network dashboard"
        subtitle="See how every station performs against your Zero-Leakage policy."
        userEmail={user?.email}
        userName={user?.full_name ?? undefined}
        onLogout={logout}
      >
      <div id="summary" className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Network shrinkage (30d)</CardTitle>
            <CardDescription>Weighted by volume across stations.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-2xl font-semibold text-slate-900">0.41%</p>
            <p className="mt-1 text-[11px] text-emerald-600">
              Below alert band (0.5%) · trending down
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Cash variance (7d)</CardTitle>
            <CardDescription>Difference between &quot;cash in hand&quot; and deposits.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-2xl font-semibold text-slate-900">₹ 3,200</p>
            <p className="mt-1 text-[11px] text-amber-600">
              Concentrated at one highway station
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Open resend alerts</CardTitle>
            <CardDescription>Shifts above 0.5% or with missing data.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-2xl font-semibold text-slate-900">4</p>
            <p className="mt-1 text-[11px] text-amber-600">3 pending owner review</p>
          </CardContent>
        </Card>
      </div>

      <Card className="min-h-[280px]">
        <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
          <div>
            <CardTitle className="text-base">Cost over time</CardTitle>
            <CardDescription>INR by day/week/month.</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-border/70 bg-muted/40 p-0.5">
              <Button size="sm" variant="default" className="h-7 px-2.5 text-xs">
                Cost
              </Button>
              <Button size="sm" variant="ghost" className="h-7 px-2.5 text-xs">
                Calls
              </Button>
            </div>
            <select className="h-8 rounded-md border border-border/70 bg-background px-2.5 text-xs text-muted-foreground">
              <option>Last 7</option>
              <option>Last 30</option>
              <option>Last 90</option>
            </select>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <ChartContainer
            config={costChartConfig}
            className="h-[220px] w-full"
          >
            <AreaChart data={costOverTimeData}>
              <defs>
                <linearGradient id="fillCost" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-cost)" stopOpacity={0.9} />
                  <stop offset="95%" stopColor="var(--color-cost)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                dataKey="cost"
                type="monotone"
                fill="url(#fillCost)"
                stroke="var(--color-cost)"
                strokeWidth={2}
                isAnimationActive
                animationDuration={800}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-[1.2fr,0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Shrinkage this week</CardTitle>
            <CardDescription>Across your entire network vs 0.5% band.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer
              config={shrinkageConfig}
              className="aspect-auto h-[230px] w-full"
            >
              <AreaChart data={shrinkageSeries}>
                <defs>
                  <linearGradient id="fillShrinkageOwner" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e5e7eb" />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  dataKey="value"
                  type="monotone"
                  fill="url(#fillShrinkageOwner)"
                  stroke="var(--color-value)"
                  strokeWidth={2}
                  isAnimationActive
                  animationDuration={800}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment mix (today)</CardTitle>
            <CardDescription>How much volume moves via each channel.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-4 pt-0">
            <ChartContainer
              config={paymentConfig}
              className="aspect-square h-[180px] w-[180px]"
            >
              <PieChart>
                <Pie
                  data={paymentMix}
                  dataKey="value"
                  nameKey="type"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                >
                  {paymentMix.map((entry) => {
                    const key =
                      entry.type === "Cash"
                        ? "cash"
                        : entry.type === "UPI"
                        ? "upi"
                        : "card";
                    const color =
                      key === "cash"
                        ? "var(--color-cash)"
                        : key === "upi"
                        ? "var(--color-upi)"
                        : "var(--color-card)";
                    return <Cell key={entry.type} fill={color} />;
                  })}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
            <div className="flex-1 space-y-2 text-xs text-slate-700 sm:text-[13px]">
              {paymentMix.map((entry) => (
                <div key={entry.type} className="flex items-center justify-between">
                  <span>{entry.type}</span>
                  <span className="font-semibold text-slate-900">
                    {entry.value}%
                  </span>
                </div>
              ))}
              <p className="pt-2 text-[11px] text-slate-500 sm:text-xs">
                UPI and card flows are matched with Bank-Go each morning.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div id="entities" className="grid gap-4 md:grid-cols-[1.2fr,0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Stations at a glance</CardTitle>
            <CardDescription>Network view across all pumps you own.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-slate-800 sm:text-[13px]">
            <div className="grid grid-cols-[2fr,1fr,1fr,auto] gap-2 border-b border-border/60 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
              <span>Station</span>
              <span>Shrinkage</span>
              <span>Cash variance</span>
              <span className="text-right">Alerts</span>
            </div>
            {branches.map((branch) => (
              <div
                key={branch.name}
                className="grid grid-cols-[2fr,1fr,1fr,auto] items-center gap-2 border-t border-border/40 py-2"
              >
                <span className="font-medium text-slate-900">{branch.name}</span>
                <span className="text-xs text-slate-800 sm:text-[13px]">
                  {branch.shrinkage}
                </span>
                <span className="text-xs text-slate-800 sm:text-[13px]">
                  {branch.cashVariance}
                </span>
                <span className="text-right text-xs text-slate-800 sm:text-[13px]">
                  {branch.alerts || "—"}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>People</CardTitle>
            <CardDescription>Who is responsible for what in your network.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-slate-800 sm:text-[13px]">
            <div className="flex items-center justify-between rounded-xl border border-border/70 bg-slate-50 px-3 py-2">
              <div>
                <p className="font-semibold text-slate-900">Pump owners</p>
                <p className="text-[11px] text-slate-500">
                  High-level visibility, no editing of raw logs.
                </p>
              </div>
              <Button size="sm" variant="outline" className="h-7 px-2 text-[11px]">
                Manage
              </Button>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border/70 bg-slate-50 px-3 py-2">
              <div>
                <p className="font-semibold text-slate-900">Managers</p>
                <p className="text-[11px] text-slate-500">
                  Control shifts and daily closing discipline.
                </p>
              </div>
              <Button size="sm" variant="outline" className="h-7 px-2 text-[11px]">
                View list
              </Button>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border/70 bg-slate-50 px-3 py-2">
              <div>
                <p className="font-semibold text-slate-900">Auditors</p>
                <p className="text-[11px] text-slate-500">
                  Read-only access to immutable logs and exports.
                </p>
              </div>
              <Button size="sm" variant="outline" className="h-7 px-2 text-[11px]">
                Share access
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div id="activity" className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Resend alerts</CardTitle>
            <CardDescription>Recent shifts above your 0.5% threshold.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-slate-700 sm:text-[13px]">
            <p>• Highway · Shift B · 0.72% shrinkage · pending investigation.</p>
            <p>• Highway · Shift C · 0.67% shrinkage · manager responded.</p>
            <p>• Ring Road · Shift A · 0.58% shrinkage · accepted normal variance.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Audit exports</CardTitle>
            <CardDescription>Quick links for partners, banks and CAs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-slate-700 sm:text-[13px]">
            <p>• Download last month&apos;s station-wise shrinkage report.</p>
            <p>• Download cash vs deposit variance summary (quarterly).</p>
            <p>• Export full immutable log for a selected date range.</p>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
    </ProtectedDashboard>
  );
}

