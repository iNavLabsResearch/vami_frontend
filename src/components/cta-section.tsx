import { ArrowRight, ShieldCheck } from "lucide-react";
import { FadeInSection } from "@/components/motion-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function CallToActionSection() {
  return (
    <FadeInSection id="cta" className="bg-white pb-16 pt-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Card className="border-primary/40 bg-gradient-to-r from-primary/[0.03] via-white to-sky-50">
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secure Your Pump Today
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                Ready to enforce a Zero-Leakage policy at your pumps?
              </h2>
              <p className="max-w-xl text-sm text-muted-foreground sm:text-[15px]">
                Plug VAMI into your existing operations and get real-time
                visibility into shrinkage, cash and branch performance — without
                changing your bank or accounting stack.
              </p>
            </div>

            <div className="flex flex-col items-stretch justify-end gap-2 sm:w-56">
              <Button className="w-full">
                Talk to the Milli Team
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full text-xs">
                Download Sample Audit Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </FadeInSection>
  );
}

