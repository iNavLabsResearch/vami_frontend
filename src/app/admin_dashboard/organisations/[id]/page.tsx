"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { DashboardShell } from "@/components/dashboard-shell";
import { ProtectedDashboard } from "@/components/protected-dashboard";
import { useAuth } from "@/context/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getOrganisation, listOrganisationPumps, type Organisation, type Pump } from "@/lib/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { Fuel, Banknote, Building2, ArrowLeft, Droplets, Wallet } from "lucide-react";

const DUMMY_SALES = [
  { day: "Mon", petrol: 1200, diesel: 800, cash: 95000 },
  { day: "Tue", petrol: 1350, diesel: 920, cash: 108000 },
  { day: "Wed", petrol: 1100, diesel: 750, cash: 88000 },
  { day: "Thu", petrol: 1420, diesel: 980, cash: 115000 },
  { day: "Fri", petrol: 1580, diesel: 1050, cash: 128000 },
  { day: "Sat", petrol: 1650, diesel: 1100, cash: 132000 },
  { day: "Sun", petrol: 980, diesel: 620, cash: 78000 },
];

export default function OrganisationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, logout } = useAuth();
  const orgId = params.id as string;
  const [org, setOrg] = useState<Organisation | null>(null);
  const [pumps, setPumps] = useState<Pump[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!orgId) return;
    setLoading(true);
    try {
      const [o, p] = await Promise.all([getOrganisation(orgId), listOrganisationPumps(orgId)]);
      setOrg(o);
      setPumps(p);
    } catch {
      setOrg(null);
      setPumps([]);
    } finally {
      setLoading(false);
    }
  }, [orgId]);

  useEffect(() => {
    load();
  }, [load]);

  if (!orgId) {
    router.replace("/admin_dashboard");
    return null;
  }

  return (
    <ProtectedDashboard dashboardRole="admin">
      <DashboardShell
        role="admin"
        title={loading ? "—" : org?.name ?? "Organisation"}
        subtitle={org ? org.address ?? "Organisation details, pumps and sales" : "Loading…"}
        userEmail={user?.email}
        userName={user?.full_name ?? undefined}
        onLogout={logout}
        activeAdminTab="organisations"
        onAdminTabChange={() => router.push("/admin_dashboard")}
      >
        <div className="mb-4">
          <Button variant="ghost" size="sm" className="gap-2" asChild>
            <Link href="/admin_dashboard">
              <ArrowLeft className="h-4 w-4" />
              Back to Admin
            </Link>
          </Button>
        </div>

        {loading ? (
          <div className="space-y-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        ) : !org ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-muted-foreground">Organisation not found.</p>
              <Button variant="outline" className="mt-4" asChild>
                <Link href="/admin_dashboard">Back to Admin</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pumps / Stations</CardTitle>
                  <Droplets className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{pumps.length}</div>
                  <p className="text-xs text-muted-foreground">Active pumps</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Petrol (this week)</CardTitle>
                  <Fuel className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">9,280 L</div>
                  <p className="text-xs text-muted-foreground">Dummy total</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Cash (this week)</CardTitle>
                  <Wallet className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹7.44L</div>
                  <p className="text-xs text-muted-foreground">Dummy total</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Sales (last 7 days)</CardTitle>
                <CardDescription>Petrol, diesel and cash — dummy data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={DUMMY_SALES}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="day" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip />
                      <Line type="monotone" dataKey="petrol" stroke="#010899" strokeWidth={2} name="Petrol (L)" />
                      <Line type="monotone" dataKey="diesel" stroke="#0d9488" strokeWidth={2} name="Diesel (L)" />
                      <Line type="monotone" dataKey="cash" stroke="#f59e0b" strokeWidth={2} name="Cash (₹)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Volume by day</CardTitle>
                <CardDescription>Dummy data for demo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DUMMY_SALES}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="day" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip />
                      <Bar dataKey="petrol" fill="#010899" name="Petrol (L)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="diesel" fill="#0d9488" name="Diesel (L)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="cash" fill="#f59e0b" name="Cash (₹)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Pumps
                </CardTitle>
              </CardHeader>
              <CardContent>
                {pumps.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No pumps yet. Add pumps from the pump owner dashboard.</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pumps.map((p) => (
                        <TableRow key={p.id}>
                          <TableCell className="font-medium">{p.name}</TableCell>
                          <TableCell>{p.location || "—"}</TableCell>
                          <TableCell>{new Date(p.created_at).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Controls</CardTitle>
                <CardDescription>Petrol, diesel and cash reconciliation — placeholder</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2 font-medium">
                      <Fuel className="h-4 w-4 text-[#010899]" />
                      Petrol
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">Tank levels, sales and variance will appear here.</p>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2 font-medium">
                      <Droplets className="h-4 w-4 text-[#0d9488]" />
                      Diesel
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">Tank levels, sales and variance will appear here.</p>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2 font-medium">
                      <Banknote className="h-4 w-4" />
                      Cash
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">Cash reconciliation and counts will appear here.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </DashboardShell>
    </ProtectedDashboard>
  );
}
