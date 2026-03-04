import { AlertOctagon, CheckCircle2, MessageCircle, FileStack } from "lucide-react";
import { FadeInSection } from "@/components/motion-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const manualPoints = [
  "Managers text shift sales on WhatsApp; data is scattered and gets lost.",
  "Evaporation and shortages surface only during monthly audits.",
  "“Cash in Hand” is a mystery until the next morning’s counting.",
  "Edits are made silently to hide daily shortages.",
];

const vamiPoints = [
  "Strict 8:30 PM cut-off — all data locked, versioned and synced.",
  "Instant Resend Alerts the moment loss crosses the 0.5% rule.",
  "Bank-Go verification links bank deposits to last night’s closing.",
  "Immutable logs — every change creates a new version, nothing deleted.",
];

export function BeforeAfterSection() {
  return (
    <FadeInSection
      id="comparison"
      className="border-b border-border/60 bg-slate-50/60"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Before vs. After VAMI
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              From WhatsApp chaos to professional-grade control.
            </h2>
          </div>
          <p className="max-w-md text-xs text-muted-foreground sm:text-[13px]">
            See how your operations transform when every litre, every rupee and
            every shift obeys a Zero-Leakage policy.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="border-border/80 bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <AlertOctagon className="h-4 w-4 text-amber-500" />
                  The Old Way · Manual
                </CardTitle>
              </div>
              <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                Risk · 1%+ hidden loss
              </span>
            </CardHeader>
            <CardContent className="space-y-3">
              {manualPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 text-xs text-slate-700"
                >
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-amber-500/70" />
                  <p>{point}</p>
                </div>
              ))}
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-[11px] text-amber-800">
                <MessageCircle className="h-3.5 w-3.5" />
                <p>
                  Operations run on memory and trust, not data. Owners discover
                  leakage weeks after the cash is gone.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/40 bg-gradient-to-b from-sky-50 via-white to-indigo-50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  The VAMI Way · Professional
                </CardTitle>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                Control · Zero-Leakage Discipline
              </span>
            </CardHeader>
            <CardContent className="space-y-3">
              {vamiPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 text-xs text-slate-800"
                >
                  <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <p>{point}</p>
                </div>
              ))}
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-dashed border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-800">
                <FileStack className="h-3.5 w-3.5" />
                <p>
                  Every day closes with a clean, CA-ready audit trail. Loss is
                  detected in hours, not months.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </FadeInSection>
  );
}

