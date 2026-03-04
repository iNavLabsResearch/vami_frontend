import { FadeInSection } from "@/components/motion-section";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    label: "Step 1",
    title: "Connect pumps & shifts",
    body: "Map tanks, nozzles and cashiers without touching your existing billing stack.",
  },
  {
    label: "Step 2",
    title: "Lock your day at 8:30 PM",
    body: "Closing data is frozen, versioned and reconciled before it can be edited.",
  },
  {
    label: "Step 3",
    title: "Wake up to clean deposits",
    body: "Morning Bank-Go verification tells you exactly which branch or mode drifted.",
  },
];

export function StepsSection() {
  return (
    <FadeInSection className="border-b border-border/40 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-[13px]">
            How VAMI fits in
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((step) => (
            <Card
              key={step.label}
              className="border-border/80 bg-slate-50/60 shadow-none"
            >
              <CardContent className="space-y-2 pb-5 pt-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary sm:text-xs">
                  {step.label}
                </p>
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                  {step.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}

