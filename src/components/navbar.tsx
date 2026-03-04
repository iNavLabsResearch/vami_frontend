import Link from "next/link";
import { ShieldCheck, Gauge, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-foreground">
              VAMI
            </span>
            <span className="text-[11px] font-medium tracking-tight text-muted-foreground">
              Financial Integrity Suite
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-xs font-medium text-muted-foreground sm:flex">
          <a href="#problem" className="hover:text-foreground transition-colors">
            Leakage Problem
          </a>
          <a href="#comparison" className="hover:text-foreground transition-colors">
            Before vs After
          </a>
          <a href="#analytics" className="hover:text-foreground transition-colors">
            Analytics
          </a>
          <a href="#pillars" className="hover:text-foreground transition-colors">
            Core Pillars
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="hidden text-xs sm:inline-flex"
          >
            <Gauge className="mr-1.5 h-3.5 w-3.5" />
            View Demo
          </Button>
          <Button asChild variant="outline" size="sm" className="text-xs">
            <Link href="/login">
              <LogIn className="mr-1.5 h-3.5 w-3.5" />
              Login
            </Link>
          </Button>
          <Button asChild size="sm" className="text-xs">
            <a href="#cta">Secure Your Pump</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

