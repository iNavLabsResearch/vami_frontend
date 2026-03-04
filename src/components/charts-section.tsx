"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const areaData = [
  { date: "2024-04-01", shrinkage: 0.9, target: 0.5 },
  { date: "2024-04-04", shrinkage: 0.7, target: 0.5 },
  { date: "2024-04-07", shrinkage: 0.6, target: 0.5 },
  { date: "2024-04-10", shrinkage: 0.55, target: 0.5 },
  { date: "2024-04-13", shrinkage: 0.52, target: 0.5 },
  { date: "2024-04-16", shrinkage: 0.48, target: 0.5 },
  { date: "2024-04-19", shrinkage: 0.44, target: 0.5 },
  { date: "2024-04-22", shrinkage: 0.41, target: 0.5 },
  { date: "2024-04-25", shrinkage: 0.39, target: 0.5 },
  { date: "2024-04-28", shrinkage: 0.36, target: 0.5 },
];

const areaConfig = {
  shrinkage: {
    label: "Actual shrinkage",
    color: "#010899",
  },
  target: {
    label: "Owner threshold",
    color: "#e5e7eb",
  },
} satisfies ChartConfig;

const growthBarData = [
  { branch: "HQ", growth: 12.4, volume: 142 },
  { branch: "Ring Road", growth: 8.2, volume: 98 },
  { branch: "Highway", growth: 6.1, volume: 87 },
  { branch: "City Center", growth: 10.8, volume: 115 },
  { branch: "Airport", growth: 5.3, volume: 76 },
];

const growthBarConfig = {
  growth: {
    label: "Growth %",
    color: "#010899",
  },
} satisfies ChartConfig;

export function ChartsSection() {
  return (
    <section id="analytics" className="min-h-[420px] border-y border-border/60 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-[13px]">
              Live integrity snapshot
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              See leakage and branch health at a glance.
            </h2>
          </div>
          <p className="max-w-md text-xs text-muted-foreground sm:text-[13px] md:text-sm">
            Simple, monotone charts built for owners — not analysts.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border/80 bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-slate-900">
                Fuel shrinkage vs 0.5% target
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Daily shrinkage steadily pulled under your discipline band.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-2 pb-4 pt-0 sm:px-4">
              <ChartContainer
                config={areaConfig}
                className="aspect-auto h-[220px] w-full"
              >
                <AreaChart data={areaData}>
                  <defs>
                    <linearGradient id="fillShrinkage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-shrinkage)" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="var(--color-shrinkage)" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#e5e7eb" />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    minTickGap={32}
                    tickFormatter={(value) =>
                      new Date(value).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })
                    }
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    dataKey="shrinkage"
                    type="monotone"
                    fill="url(#fillShrinkage)"
                    stroke="var(--color-shrinkage)"
                    strokeWidth={2}
                    isAnimationActive
                    animationDuration={800}
                    animationEasing="ease-out"
                  />
                  <Area
                    dataKey="target"
                    type="stepAfter"
                    stroke="var(--color-target)"
                    strokeWidth={1.5}
                    fill="transparent"
                    strokeDasharray="4 4"
                    isAnimationActive
                    animationDuration={600}
                    animationEasing="linear"
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="border-border/80 bg-white">
            <CardHeader className="items-start pb-3">
              <CardTitle className="text-sm font-semibold text-slate-900">
                Network growth by branch
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Volume growth and trend across outlets this month.
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-4 pt-0">
              <ChartContainer
                config={growthBarConfig}
                className="aspect-auto h-[220px] w-full"
              >
                <BarChart data={growthBarData} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                  <CartesianGrid vertical={false} stroke="#e5e7eb" />
                  <XAxis
                    dataKey="branch"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.length > 10 ? value.slice(0, 8) + "…" : value}
                  />
                  <YAxis
                    yAxisId="growth"
                    orientation="left"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    yAxisId="growth"
                    dataKey="growth"
                    fill="var(--color-growth)"
                    radius={[4, 4, 0, 0]}
                    isAnimationActive
                    animationDuration={600}
                    animationEasing="ease-out"
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                </BarChart>
              </ChartContainer>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
                <span>
                  Network integrity trending up by{" "}
                  <span className="font-medium text-slate-900">4.8%</span> this month.
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

