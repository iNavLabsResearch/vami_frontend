import { DatabaseBackup, MailWarning, Network } from "lucide-react";
import { FadeInSection } from "@/components/motion-section";
import { Card, CardContent } from "@/components/ui/card";

const pillars = [
  {
    icon: DatabaseBackup,
    title: "No-Delete Integrity",
    description:
      "Every edit creates a new version with timestamp, user and branch. Nothing is overwritten, nothing is erased.",
    label: "Immutable by design",
  },
  {
    icon: MailWarning,
    title: "Automated Resend Alerts",
    description:
      "Loss breaching 0.5%? Owners and supervisors receive instant alerts with full context, not just a number.",
    label: "Loss escalations in minutes",
  },
  {
    icon: Network,
    title: "Multi-Tenant Oversight",
    description:
      "From a single view, monitor every outlet, every shift and every payment channel across your network.",
    label: "One owner · infinite pumps",
  },
];

export function CorePillarsSection() {
  return (
    <FadeInSection
      id="pillars"
      className="border-b border-border/60 bg-slate-50/60"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Core Pillars
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              A Financial Integrity Suite — not just another app.
            </h2>
          </div>
          <p className="max-w-md text-xs text-muted-foreground sm:text-[13px]">
            VAMI hardcodes discipline into your operations with a no-delete
            ledger, automated escalations and true multi-tenant oversight.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.1fr,1fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.slice(0, 2).map((pillar) => (
              <Card
                key={pillar.title}
                className="border-border/80 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.05)]"
              >
                <CardContent className="space-y-3 pb-4 pt-4">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <pillar.icon className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="text-[11px] font-medium text-primary">
                    {pillar.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-primary/40 bg-gradient-to-b from-primary/[0.03] via-white to-sky-50">
            <CardContent className="space-y-4 pb-5 pt-4">
              <div className="inline-flex h-9 items-center rounded-full border border-dashed border-primary/40 bg-primary/5 px-3 text-[11px] font-medium text-primary">
                <Network className="mr-1.5 h-3.5 w-3.5" />
                Multi-Tenant Oversight · Owner View
              </div>
              <p className="text-xs leading-relaxed text-slate-800">
                See which outlet, shift or payment mode is hurting your margin.
                VAMI surfaces leakage patterns so you can act before they become
                habits.
              </p>
              <div className="grid gap-3 text-[11px] text-slate-700 sm:grid-cols-3">
                <div>
                  <p className="text-slate-500">Branches</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    12 active
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">High-risk days (30d)</p>
                  <p className="mt-1 text-sm font-semibold text-amber-600">
                    4 flagged
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Audit-ready exports</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-600">
                    &lt; 60 seconds
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </FadeInSection>
  );
}

