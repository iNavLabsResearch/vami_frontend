import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 sm:text-[13px]">
        <div className="space-y-1">
          <p className="font-semibold text-slate-900">VAMI</p>
          <p>Financial integrity for fuel stations, crafted by Milli.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-[11px] sm:text-xs">
            © {new Date().getFullYear()} VAMI. All rights reserved.
          </span>
          <nav className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs">
            <Link href="#" className="hover:text-slate-900">
              Platform
            </Link>
            <Link href="#" className="hover:text-slate-900">
              Pricing
            </Link>
            <Link href="#" className="hover:text-slate-900">
              Terms
            </Link>
            <Link href="#" className="hover:text-slate-900">
              Privacy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

