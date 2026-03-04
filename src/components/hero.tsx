import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeInSection } from "@/components/motion-section";

export function HeroSection() {
  return (
    <FadeInSection className="hero-glow border-b border-border/40 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24">
        <Badge className="bg-primary/5 text-primary">
          Financial integrity for modern fuel pumps
        </Badge>
        <h1 className="mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[52px]">
          Total control over every litre ⛽ and every rupee 💰.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          VAMI is a light, opinionated layer on top of your pumps and bank{" "}
          that keeps shrinkage below{" "}
          <span className="font-semibold text-slate-900">0.5%</span> and cash
          reconciled before breakfast.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="bg-primary text-primary-foreground shadow-[0_18px_45px_rgba(15,23,42,0.12)] hover:bg-primary/90">
            Talk to the Milli team
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" className="bg-white/70 backdrop-blur border-primary/30 text-primary hover:bg-primary/5">
            View sample dashboard
          </Button>
        </div>

        <dl className="mt-6 grid w-full grid-cols-2 gap-4 text-xs text-muted-foreground sm:grid-cols-3">
          <div className="space-y-0.5">
            <dt>Shrinkage captured</dt>
            <dd className="text-base font-semibold text-slate-900">&gt; 0.5% days flagged</dd>
          </div>
          <div className="space-y-0.5">
            <dt>Closing discipline</dt>
            <dd className="text-base font-semibold text-slate-900">8:30 PM lock</dd>
          </div>
          <div className="space-y-0.5">
            <dt>Branches</dt>
            <dd className="text-base font-semibold text-slate-900">Single pane view</dd>
          </div>
        </dl>
      </div>
    </FadeInSection>
  );
}

