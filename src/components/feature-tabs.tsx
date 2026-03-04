import { Fuel, LineChart, Radar } from "lucide-react";
import { FadeInSection } from "@/components/motion-section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function FeatureTabsSection() {
  return (
    <FadeInSection id="analytics" className="border-b border-border/60 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Milli-AI Analytics
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              One dashboard for shrinkage, cash and owner insights.
            </h2>
          </div>
          <p className="max-w-md text-xs text-muted-foreground sm:text-[13px]">
            Switch between fuel, cash and owner views without exporting to
            Excel. Designed for high-density, high-signal monitoring.
          </p>
        </div>

        <Tabs defaultValue="fuel" className="space-y-4">
          <TabsList>
            <TabsTrigger value="fuel">
              <Fuel className="mr-1.5 h-3.5 w-3.5" />
              Fuel Management
            </TabsTrigger>
            <TabsTrigger value="cash">
              <LineChart className="mr-1.5 h-3.5 w-3.5" />
              Cash Flow
            </TabsTrigger>
            <TabsTrigger value="owner">
              <Radar className="mr-1.5 h-3.5 w-3.5" />
              Owner Insights
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fuel" className="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-800">
                Real-time shrinkage detection with 0.5% Resend Alert rule.
              </p>
              <div className="space-y-3 rounded-xl border border-dashed border-border/80 bg-slate-50/80 p-4">
                <div className="flex items-center justify-between text-[11px] text-slate-600">
                  <span>Nozzles monitored</span>
                  <span className="font-semibold text-slate-900">24</span>
                </div>
                <div className="h-32 w-full overflow-hidden rounded-lg bg-white">
                  <div className="flex h-full items-end gap-1.5 px-3 pb-2">
                    {Array.from({ length: 12 }).map((_, i) => {
                      const value = 20 + ((i * 9) % 60);
                      const overThreshold = value > 55;
                      return (
                        <div
                          key={i}
                          className="flex-1 overflow-hidden rounded-full bg-slate-200"
                        >
                          <div
                            className={
                              overThreshold ? "bg-amber-500" : "bg-primary"
                            }
                            style={{ height: `${value}%` }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                  <span>
                    Threshold:{" "}
                    <span className="font-semibold text-slate-900">0.5%</span>
                  </span>
                  <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-amber-700">
                    3 nozzles breached today · Alerts emailed
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-border/80 bg-slate-50/80 p-4 text-[11px] text-slate-700">
              <h3 className="text-xs font-semibold text-slate-900">
                Shift discipline in action
              </h3>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>
                    Every shift frozen at <strong>8:30 PM</strong> with a strict{" "}
                    30-minute grace period.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>
                    Late entries auto-flagged with user, time and branch metadata.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>
                    Owner sees a red band on days where evaporation beats
                    tolerance.
                  </span>
                </li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="cash" className="grid gap-6 lg:grid-cols-[1.1fr,1fr]">
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-800">
                Card vs UPI vs Cash — reconciled against Bank-Go every morning.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Cash", amount: "₹ 2,15,000", ratio: 45, color: "bg-emerald-500" },
                  { label: "UPI", amount: "₹ 98,430", ratio: 30, color: "bg-sky-500" },
                  { label: "Card", amount: "₹ 1,32,800", ratio: 25, color: "bg-indigo-500" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="space-y-1 rounded-xl border border-border/80 bg-slate-50 p-3"
                  >
                    <p className="text-[11px] text-slate-500">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.amount}
                    </p>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`${item.color} h-full`}
                        style={{ width: `${item.ratio}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-border/80 bg-slate-50/80 p-4 text-[11px] text-slate-700">
              <h3 className="text-xs font-semibold text-slate-900">
                Morning Bank-Go verification
              </h3>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>
                    Deposits timestamped and reconciled with previous night’s{" "}
                    <strong>Cash in Hand</strong>.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Variance beyond tolerance auto-escalated to owner.</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Exports and audit trails ready for CA in one click.</span>
                </li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="owner" className="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-800">
                A single pane of glass for every branch, every shift and every
                rupee.
              </p>
              <div className="space-y-3 rounded-xl border border-border/80 bg-slate-50/80 p-4">
                <div className="grid grid-cols-3 gap-3 text-[11px] text-slate-700">
                  <div>
                    <p className="text-slate-500">Network Shrinkage</p>
                    <p className="mt-1 text-sm font-semibold text-emerald-600">
                      0.38%
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Branches on Discipline</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      11 / 12
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Open Resend Alerts</p>
                    <p className="mt-1 text-sm font-semibold text-amber-600">
                      3 shifts
                    </p>
                  </div>
                </div>
                <div className="mt-2 h-28 w-full rounded-xl bg-gradient-to-r from-primary/10 via-sky-200/60 to-emerald-200/60" />
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-primary/50 bg-indigo-950/95 p-4 text-[11px] text-slate-100">
              <h3 className="text-xs font-semibold text-slate-50">
                Owner command summary
              </h3>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>
                    Instant view of which branch is leaking and which manager is
                    over-performing.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>
                    Drill from network KPI to individual nozzle in two clicks.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>
                    Export branch-wise leakage report for partners, auditors and
                    banks.
                  </span>
                </li>
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </FadeInSection>
  );
}

