import { AlertTriangle, Calculator, FileText, Users } from "lucide-react";
import { FadeInSection } from "@/components/motion-section";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: AlertTriangle,
    title: "Automated Shrinkage Detection",
    description:
      "Milli-AI runs real-time evaporation math on every nozzle, every shift, every day.",
    metric: "0.5% alert threshold",
  },
  {
    icon: FileText,
    title: "Shift-Lock Integrity",
    description:
      "8:00 PM closing rules with 30-minute grace ensure no late edits or hidden adjustments.",
    metric: "Immutable shift closure",
  },
  {
    icon: Calculator,
    title: "Immutable Audit Trail",
    description:
      "No-delete architecture. Every edit creates a new version with user, time and branch.",
    metric: "100% change history",
  },
  {
    icon: Users,
    title: "Multi-Tenant Command",
    description:
      "One owner, infinite pump locations. Zoom from network-level KPIs down to a single nozzle.",
    metric: "Network-wide oversight",
  },
];

export function LeakageProblemSection() {
  return (
    <FadeInSection id="problem" className="border-b border-border/60 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              The Leakage Problem
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Stop invisible loss before it hits your books.
            </h2>
          </div>
          <p className="max-w-md text-xs text-muted-foreground sm:text-[13px]">
            Fuel evaporation, manual entry errors and &quot;adjusted&quot; cash
            are rarely caught in time. VAMI turns every shift into a
            timestamped, reconciled data asset.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="border-dashed border-border/80 bg-slate-50/60 shadow-none"
            >
              <CardContent className="space-y-3 pb-4 pt-4">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <feature.icon className="h-4 w-4" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
                <p className="text-[11px] font-medium text-primary">
                  {feature.metric}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}

