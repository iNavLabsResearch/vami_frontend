import { ShieldCheck, AlarmClock, FileText } from "lucide-react";
import { FadeInSection } from "@/components/motion-section";
import { Card, CardContent } from "@/components/ui/card";

const items = [
  {
    icon: ShieldCheck,
    title: "Zero-leakage discipline",
    body: "Strict 8:30 PM cut-offs and immutable logs that make shrinkage obvious.",
  },
  {
    icon: AlarmClock,
    title: "Instant loss alerts",
    body: "Owner-ready alerts the moment a day crosses the 0.5% shrinkage band.",
  },
  {
    icon: FileText,
    title: "Audit in one export",
    body: "Branch-wise PDFs that your CA and partners can trust without extra Excel.",
  },
];

export function FeatureGridSection() {
  return (
    <FadeInSection className="border-b border-border/40 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-[13px]">
            Why owners pick VAMI
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Light on words, heavy on control.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <Card
              key={item.title}
              className="border-border/80 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.06)]"
            >
              <CardContent className="space-y-3 pb-5 pt-4">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/5 text-primary">
                  <item.icon className="h-4 w-4" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}

