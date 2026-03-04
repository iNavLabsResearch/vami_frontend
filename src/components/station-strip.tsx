import Image from "next/image";
import { FadeInSection } from "@/components/motion-section";

export function StationStrip() {
  return (
    <FadeInSection className="border-b border-border/40 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pb-10 pt-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 text-left sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Built for real forecourts
            </p>
            <p className="mt-1 max-w-xl text-xs text-muted-foreground sm:text-[13px]">
              Designed around multi-bay fuel stations where one missed shift can
              wipe a week of margin.
            </p>
          </div>
          <p className="text-[11px] text-muted-foreground">
            VAMI maps neatly on top of your existing pump layout.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border/60 bg-slate-950/90">
          <div className="relative h-64 w-full sm:h-80 md:h-88">
            <Image
              src="/pumpg.jpeg"
              alt="Modern multi-bay fuel station at dusk"
              fill
              className="object-cover opacity-90"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-slate-950/0" />
            <div className="absolute inset-x-4 bottom-5 flex flex-col gap-4 text-slate-100 sm:inset-x-6 sm:bottom-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="w-full max-w-xl rounded-2xl bg-slate-950/75 p-5 backdrop-blur-md">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/50 sm:text-base">
                  Try Now
                </p>
                <p className="mt-2 text-xl font-bold leading-tight text-white sm:text-2xl lg:text-[28px]">
                  Vital Asset Management Interface
                </p>
                <p className="mt-2 text-base leading-relaxed text-white/85 sm:text-lg">
                  Store and manage your fuel station data in one place.
                </p>
              </div>
              <div className="mt-2 flex w-full max-w-xs flex-col gap-3 text-[11px] text-white sm:mt-0 sm:text-xs">
                <div className="rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl leading-none">
                      ⏰
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white sm:text-base">
                        8:30 PM lock-ins
                      </p>
                      <p className="text-[11px] text-white/80 sm:text-xs">
                        Shifts freeze on time, every day.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl leading-none">
                      🧾
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white sm:text-base">
                        CA-ready logs
                      </p>
                      <p className="text-[11px] text-white/80 sm:text-xs">
                        Clean, versioned history for audits.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl leading-none">
                      🏪
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white sm:text-base">
                        Multi-branch
                      </p>
                      <p className="text-[11px] text-white/80 sm:text-xs">
                        One pane of glass across outlets.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}

