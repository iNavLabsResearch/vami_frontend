"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { forgotPasswordApi } from "@/lib/api";
import { useAuth, dashboardPathForRole } from "@/context/auth-context";

export default function LoginPage() {
  const { user, token, login, loading, error } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmailOrPhone, setForgotEmailOrPhone] = useState("");
  const [forgotSubmitting, setForgotSubmitting] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);

  useEffect(() => {
    if (loading || !token || !user) return;
    router.replace(dashboardPathForRole(user.role));
  }, [loading, token, user, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      // Error is shown via useAuth if we set it there; login() throws on API error
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleForgotSubmit(e: React.FormEvent) {
    e.preventDefault();
    setForgotSubmitting(true);
    setForgotSuccess(false);
    try {
      await forgotPasswordApi(forgotEmailOrPhone.trim());
      setForgotSuccess(true);
    } catch {
      setForgotSuccess(false);
    } finally {
      setForgotSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (token && user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Redirecting…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <div className="mx-4 flex w-full max-w-5xl overflow-hidden rounded-3xl border border-border/60 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
        <div className="relative hidden w-1/2 bg-slate-950/90 md:block">
          <Image
            src="/pumpg.jpeg"
            alt="Fuel station at night"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/10" />
          <div className="absolute inset-x-8 bottom-8 space-y-3 text-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
              <ShieldCheck className="h-3.5 w-3.5" />
              VAMI · Zero-leakage login
            </div>
            <h2 className="max-w-xs text-xl font-semibold leading-tight">
              Owners log in here to see every litre and every rupee.
            </h2>
            <p className="max-w-xs text-[13px] text-white/80">
              Secure access with immutable audit history for every action taken
              on the dashboard.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-1 items-center justify-center px-6 py-8 sm:px-8 lg:px-10">
          <Card className="w-full border-none shadow-none">
            <CardHeader className="space-y-3 px-0 pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-[13px]">
                Welcome back
              </p>
              <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Sign in to VAMI
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground sm:text-[15px]">
                Use your owner or manager credentials to access fuel shrinkage and cash
                reconciliation for every branch.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-0 pb-0">
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                    {error}
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="email">Work email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@station.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground sm:text-[13px]">
                  <div className="flex items-center gap-2">
                    <input
                      id="remember"
                      type="checkbox"
                      className="h-3.5 w-3.5 rounded border-border text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                    <Label htmlFor="remember" className="text-[11px] sm:text-[13px]">
                      Remember this device
                    </Label>
                  </div>
                  <Link href="#" className="text-primary hover:underline" onClick={(e) => { e.preventDefault(); setForgotOpen(true); }}>
                    Forgot password?
                  </Link>
                </div>
                <Button
                  type="submit"
                  className="mt-2 h-11 w-full text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={submitting}
                >
                  {submitting ? "Signing in…" : "Sign in"}
                </Button>
              </form>
              <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">
                Don&apos;t have access yet?{" "}
                <Link href="#" className="text-primary hover:underline">
                  Talk to the Milli team
                </Link>
                .
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Sheet open={forgotOpen} onOpenChange={(open) => { setForgotOpen(open); if (!open) { setForgotSuccess(false); setForgotEmailOrPhone(""); } }}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Forgot password</SheetTitle>
          </SheetHeader>
          <p className="text-sm text-muted-foreground mt-2">Enter your email or phone number. A request will be sent to your admin.</p>
          <form onSubmit={handleForgotSubmit} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="forgot-email-phone">Email or phone</Label>
              <Input
                id="forgot-email-phone"
                type="text"
                placeholder="you@station.com or +91..."
                value={forgotEmailOrPhone}
                onChange={(e) => setForgotEmailOrPhone(e.target.value)}
                required
              />
            </div>
            {forgotSuccess && <p className="text-sm text-green-600">Request submitted. Your admin will be notified.</p>}
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={forgotSubmitting}>
              {forgotSubmitting ? "Submitting…" : "Submit request"}
            </Button>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  );
}
