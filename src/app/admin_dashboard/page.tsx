"use client";

import { useState, useEffect, useCallback } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { ProtectedDashboard } from "@/components/protected-dashboard";
import { useAuth } from "@/context/auth-context";
import type { AdminTab } from "@/components/dashboard-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getAdminStats,
  listOrganisations,
  createOrganisation,
  updateOrganisation,
  deleteOrganisation,
  listPumpOwners,
  createPumpOwner,
  updatePumpOwner,
  deletePumpOwner,
  listBranchManagers,
  createBranchManager,
  updateBranchManager,
  deleteBranchManager,
  listNotifications,
  resolveNotification,
  type AdminStats as AdminStatsType,
  type Organisation,
  type User,
  type ForgotPasswordNotification,
  type UserRole,
} from "@/lib/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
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
import { Fuel, Banknote, Building2, Users, Bell, Loader2, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [stats, setStats] = useState<AdminStatsType | null>(null);
  const [organisations, setOrganisations] = useState<Organisation[]>([]);
  const [pumpOwners, setPumpOwners] = useState<User[]>([]);
  const [managers, setManagers] = useState<User[]>([]);
  const [notifications, setNotifications] = useState<ForgotPasswordNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [tabLoading, setTabLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState<"org" | "owner" | "manager" | null>(null);
  const [editingOrg, setEditingOrg] = useState<Organisation | null>(null);
  const [editingOwner, setEditingOwner] = useState<User | null>(null);
  const [editingManager, setEditingManager] = useState<User | null>(null);

  const loadStats = useCallback(async () => {
    try {
      const s = await getAdminStats();
      setStats(s);
    } catch {
      setStats({ assets_count: 0, cash_managed_count: 0, organisations_count: 0, managers_count: 0 });
    }
  }, []);

  const loadOrganisations = useCallback(async () => {
    try {
      const list = await listOrganisations();
      setOrganisations(list);
    } catch {
      setOrganisations([]);
    }
  }, []);

  const loadPumpOwners = useCallback(async () => {
    try {
      const list = await listPumpOwners();
      setPumpOwners(list);
    } catch {
      setPumpOwners([]);
    }
  }, []);

  const loadManagers = useCallback(async () => {
    try {
      const list = await listBranchManagers();
      setManagers(list);
    } catch {
      setManagers([]);
    }
  }, []);

  const loadNotifications = useCallback(async () => {
    try {
      const list = await listNotifications();
      setNotifications(list);
    } catch {
      setNotifications([]);
    }
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      await loadStats();
      setLoading(false);
    })();
  }, [loadStats]);

  useEffect(() => {
    setTabLoading(true);
    if (activeTab === "organisations") loadOrganisations().finally(() => setTabLoading(false));
    else if (activeTab === "pump-owners") loadPumpOwners().finally(() => setTabLoading(false));
    else if (activeTab === "managers") loadManagers().finally(() => setTabLoading(false));
    else if (activeTab === "notifications" || activeTab === "dashboard") loadNotifications().finally(() => setTabLoading(false));
    else setTabLoading(false);
  }, [activeTab, loadOrganisations, loadPumpOwners, loadManagers, loadNotifications]);

  return (
    <ProtectedDashboard dashboardRole="admin">
      <DashboardShell
        role="admin"
        title="Admin control centre"
        subtitle="Manage organisations, pump owners and branch managers."
        userEmail={user?.email}
        userName={user?.full_name ?? undefined}
        onLogout={logout}
        activeAdminTab={activeTab}
        onAdminTabChange={setActiveTab}
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {loading ? (
            <>
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-4 rounded" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-8 w-16 mb-2" />
                    <Skeleton className="h-3 w-20" />
                  </CardContent>
                </Card>
              ))}
            </>
          ) : (
          <>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Assets (petrol managed)</CardTitle>
              <Fuel className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "—" : stats?.assets_count ?? 0}</div>
              <p className="text-xs text-muted-foreground">Pumps / stations</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cash managed</CardTitle>
              <Banknote className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "—" : stats?.cash_managed_count ?? 0}</div>
              <p className="text-xs text-muted-foreground">Tracked</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Organisations</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "—" : stats?.organisations_count ?? 0}</div>
              <p className="text-xs text-muted-foreground">Active</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Managers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "—" : stats?.managers_count ?? 0}</div>
              <p className="text-xs text-muted-foreground">Branch managers</p>
            </CardContent>
          </Card>
          </>
          )}
        </div>

        {activeTab === "dashboard" && (
          <AdminDashboardView stats={stats} loading={loading} notifications={notifications} />
        )}

        {activeTab === "organisations" && (
          <OrganisationsTab
            organisations={organisations}
            tabLoading={tabLoading}
            onRefresh={loadOrganisations}
            onEdit={(org) => { setEditingOrg(org); setDialogOpen("org"); }}
            onDelete={async (id) => { if (confirm("Delete this organisation?")) { await deleteOrganisation(id); loadOrganisations(); loadStats(); toast.success("Organisation deleted"); } }}
            onOpenNew={() => { setEditingOrg(null); setDialogOpen("org"); }}
            dialogOpen={dialogOpen === "org"}
            onDialogOpenChange={(open) => { if (!open) { setDialogOpen(null); setEditingOrg(null); } else setDialogOpen("org"); }}
            editingOrg={editingOrg}
            onSaved={() => { loadOrganisations(); loadStats(); setDialogOpen(null); setEditingOrg(null); toast.success("Organisation saved"); }}
          />
        )}

        {activeTab === "pump-owners" && (
          <PumpOwnersTab
            owners={pumpOwners}
            organisations={organisations}
            tabLoading={tabLoading}
            onRefresh={loadPumpOwners}
            onEdit={(u) => { setEditingOwner(u); setDialogOpen("owner"); }}
            onDelete={async (id) => { if (confirm("Deactivate this pump owner?")) { await deletePumpOwner(id); loadPumpOwners(); loadStats(); toast.success("Pump owner deactivated"); } }}
            onOpenNew={() => { setEditingOwner(null); setDialogOpen("owner"); }}
            dialogOpen={dialogOpen === "owner"}
            onDialogOpenChange={(open) => { if (!open) { setDialogOpen(null); setEditingOwner(null); } else setDialogOpen("owner"); }}
            editingOwner={editingOwner}
            onSaved={() => { loadPumpOwners(); loadStats(); setDialogOpen(null); setEditingOwner(null); toast.success("Pump owner saved"); }}
          />
        )}

        {activeTab === "managers" && (
          <ManagersTab
            managers={managers}
            organisations={organisations}
            tabLoading={tabLoading}
            onRefresh={loadManagers}
            onEdit={(u) => { setEditingManager(u); setDialogOpen("manager"); }}
            onDelete={async (id) => { if (confirm("Deactivate this manager?")) { await deleteBranchManager(id); loadManagers(); loadStats(); toast.success("Manager deactivated"); } }}
            onOpenNew={() => { setEditingManager(null); setDialogOpen("manager"); }}
            dialogOpen={dialogOpen === "manager"}
            onDialogOpenChange={(open) => { if (!open) { setDialogOpen(null); setEditingManager(null); } else setDialogOpen("manager"); }}
            editingManager={editingManager}
            onSaved={() => { loadManagers(); loadStats(); setDialogOpen(null); setEditingManager(null); toast.success("Manager saved"); }}
          />
        )}

        {activeTab === "notifications" && (
          <NotificationsTab
            notifications={notifications}
            onRefresh={loadNotifications}
            onResolve={async (id) => { await resolveNotification(id); toast.success("Request marked resolved"); }}
          />
        )}
      </DashboardShell>
    </ProtectedDashboard>
  );
}

const DUMMY_CHART_DATA = [
  { name: "Mon", fuel: 4200, cash: 3800 },
  { name: "Tue", fuel: 4500, cash: 4100 },
  { name: "Wed", fuel: 3800, cash: 3900 },
  { name: "Thu", fuel: 5100, cash: 4400 },
  { name: "Fri", fuel: 4800, cash: 4600 },
  { name: "Sat", fuel: 5200, cash: 4900 },
  { name: "Sun", fuel: 3900, cash: 3700 },
];

const DUMMY_REQUESTS = [
  { id: "d1", email_or_phone: "owner@example.com", user_role: "pump_owner", created_at: new Date().toISOString(), status: "pending" as const },
  { id: "d2", email_or_phone: "+91 98765 43210", user_role: "branch_manager", created_at: new Date(Date.now() - 86400000).toISOString(), status: "pending" as const },
];

function AdminDashboardView({
  stats,
  loading,
  notifications,
}: {
  stats: AdminStatsType | null;
  loading: boolean;
  notifications: ForgotPasswordNotification[];
}) {
  const pendingNotifications = notifications.filter((n) => n.status === "pending");
  const displayRequests = pendingNotifications.length > 0 ? pendingNotifications : DUMMY_REQUESTS;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Fuel & cash (last 7 days)</CardTitle>
          <CardDescription>Dummy data for demo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DUMMY_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Line type="monotone" dataKey="fuel" stroke="#010899" strokeWidth={2} name="Fuel (L)" />
                <Line type="monotone" dataKey="cash" stroke="#0d9488" strokeWidth={2} name="Cash (₹)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Volume by day</CardTitle>
          <CardDescription>Dummy data for demo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DUMMY_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Bar dataKey="fuel" fill="#010899" name="Fuel (L)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cash" fill="#0d9488" name="Cash (₹)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Recent requests & notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          {displayRequests.length === 0 ? (
            <p className="text-sm text-muted-foreground">No pending requests.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email / Phone</TableHead>
                  <TableHead>User role</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayRequests.map((n) => (
                  <TableRow key={n.id}>
                    <TableCell className="font-medium">{n.email_or_phone}</TableCell>
                    <TableCell>{n.user_role ?? "—"}</TableCell>
                    <TableCell>{new Date(n.created_at).toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function OrganisationsTab({
  organisations,
  tabLoading,
  onRefresh,
  onEdit,
  onDelete,
  onOpenNew,
  dialogOpen,
  onDialogOpenChange,
  editingOrg,
  onSaved,
}: {
  organisations: Organisation[];
  tabLoading: boolean;
  onRefresh: () => void;
  onEdit: (org: Organisation) => void;
  onDelete: (id: string) => void;
  onOpenNew: () => void;
  dialogOpen: boolean;
  onDialogOpenChange: (open: boolean) => void;
  editingOrg: Organisation | null;
  onSaved: () => void;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const columns: ColumnDef<Organisation>[] = [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
      cell: ({ row }) => (
        <Link href={`/admin_dashboard/organisations/${row.original.id}`} className="text-primary hover:underline font-medium">
          {row.original.name}
        </Link>
      ),
    },
    { accessorKey: "address", header: "Address", enableSorting: true, cell: ({ row }) => row.original.address || "—" },
    {
      id: "actions",
      header: () => <span className="text-right w-full block">Actions</span>,
      enableSorting: false,
      cell: ({ row }) => (
        <div className="text-right">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={(e) => { e.preventDefault(); onEdit(row.original); }} aria-label="Edit">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => onDelete(row.original.id)} aria-label="Delete">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];
  const table = useReactTable({
    data: organisations,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Organisations</CardTitle>
        <OrganisationFormDialog open={dialogOpen} onOpenChange={onDialogOpenChange} editing={editingOrg} onSaved={onSaved} trigger={<Button size="sm" onClick={onOpenNew}>New organisation</Button>} />
      </CardHeader>
      <CardContent>
        {tabLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-9 w-full" />
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (
        <>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className={header.column.getCanSort() ? "cursor-pointer select-none" : ""} onClick={header.column.getToggleSortingHandler()}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {header.column.getIsSorted() === "asc" ? " ↑" : header.column.getIsSorted() === "desc" ? " ↓" : ""}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                  No organisations.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <div className="flex items-center justify-between px-2 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Rows per page</span>
            <Select
              value={`${table.getState().pagination.pageSize}`}
              onValueChange={(v) => table.setPageSize(Number(v))}
            >
              <SelectTrigger className="h-8 w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent side="top">
                {[10, 20, 30, 50].map((n) => (
                  <SelectItem key={n} value={`${n}`}>{n}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span>Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}</span>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        </>
        )}
      </CardContent>
    </Card>
  );
}

function OrganisationFormDialog({
  open,
  onOpenChange,
  editing,
  onSaved,
  trigger,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: Organisation | null;
  onSaved: () => void;
  trigger: React.ReactNode;
}) {
  const [name, setName] = useState(editing?.name ?? "");
  const [address, setAddress] = useState(editing?.address ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setName(editing?.name ?? "");
      setAddress(editing?.address ?? "");
    }
  }, [open, editing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await updateOrganisation(editing.id, { name, address });
      else await createOrganisation({ name, address });
      onSaved();
      onOpenChange(false);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {trigger}
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit organisation" : "New organisation"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="org-name">Name</Label>
              <Input id="org-name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="org-address">Address</Label>
              <Input id="org-address" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <Button type="submit" disabled={saving} className="gap-2">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Save
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

function PumpOwnersTab({
  owners,
  organisations,
  tabLoading,
  onRefresh,
  onEdit,
  onDelete,
  onOpenNew,
  dialogOpen,
  onDialogOpenChange,
  editingOwner,
  onSaved,
}: {
  owners: User[];
  organisations: Organisation[];
  tabLoading: boolean;
  onRefresh: () => void;
  onEdit: (u: User) => void;
  onDelete: (id: string) => void;
  onOpenNew: () => void;
  dialogOpen: boolean;
  onDialogOpenChange: (open: boolean) => void;
  editingOwner: User | null;
  onSaved: () => void;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const columns: ColumnDef<User>[] = [
    { accessorKey: "full_name", header: "Name", enableSorting: true, cell: ({ row }) => row.original.full_name || "—" },
    { accessorKey: "email", header: "Email", enableSorting: true },
    {
      accessorKey: "organisation_id",
      header: "Organisation",
      enableSorting: true,
      cell: ({ row }) => organisations.find((o) => o.id === row.original.organisation_id)?.name ?? "—",
    },
    {
      id: "actions",
      header: () => <span className="text-right w-full block">Actions</span>,
      enableSorting: false,
      cell: ({ row }) => (
        <div className="text-right">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => onEdit(row.original)} aria-label="Edit">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => onDelete(row.original.id)} aria-label="Deactivate">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];
  const table = useReactTable({
    data: owners,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Pump owners</CardTitle>
        <PumpOwnerFormDialog open={dialogOpen} onOpenChange={onDialogOpenChange} editing={editingOwner} organisations={organisations} onSaved={onSaved} trigger={<Button size="sm" onClick={onOpenNew}>Add pump owner</Button>} />
      </CardHeader>
      <CardContent>
        {tabLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-9 w-full" />
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (
        <>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className={header.column.getCanSort() ? "cursor-pointer select-none" : ""} onClick={header.column.getToggleSortingHandler()}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {header.column.getIsSorted() === "asc" ? " ↑" : header.column.getIsSorted() === "desc" ? " ↓" : ""}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                  No pump owners.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <div className="flex items-center justify-between px-2 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Rows per page</span>
            <Select value={`${table.getState().pagination.pageSize}`} onValueChange={(v) => table.setPageSize(Number(v))}>
              <SelectTrigger className="h-8 w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent side="top">
                {[10, 20, 30, 50].map((n) => (
                  <SelectItem key={n} value={`${n}`}>{n}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span>Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}</span>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        </>
        )}
      </CardContent>
    </Card>
  );
}

function PumpOwnerFormDialog({
  open,
  onOpenChange,
  editing,
  organisations,
  onSaved,
  trigger,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: User | null;
  organisations: Organisation[];
  onSaved: () => void;
  trigger: React.ReactNode;
}) {
  const [email, setEmail] = useState(editing?.email ?? "");
  const [fullName, setFullName] = useState(editing?.full_name ?? "");
  const [password, setPassword] = useState("");
  const [organisationId, setOrganisationId] = useState(editing?.organisation_id ?? organisations[0]?.id ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setEmail(editing?.email ?? "");
      setFullName(editing?.full_name ?? "");
      setPassword("");
      setOrganisationId(editing?.organisation_id ?? organisations[0]?.id ?? "");
    }
  }, [open, editing, organisations]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await updatePumpOwner(editing.id, { email, full_name: fullName || null, organisation_id: organisationId || null });
      else {
        if (!password) { alert("Password required"); setSaving(false); return; }
        await createPumpOwner({ email, password, full_name: fullName || undefined, role: "pump_owner" as UserRole, organisation_id: organisationId || undefined });
      }
      onSaved();
      onOpenChange(false);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {trigger}
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit pump owner" : "Add pump owner"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="owner-email">Email</Label>
              <Input id="owner-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={!!editing} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner-name">Full name</Label>
              <Input id="owner-name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            {!editing && (
              <div className="space-y-2">
                <Label htmlFor="owner-password">Password</Label>
                <Input id="owner-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required={!editing} />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="owner-org">Organisation</Label>
              <select id="owner-org" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm" value={organisationId} onChange={(e) => setOrganisationId(e.target.value)}>
                <option value="">—</option>
                {organisations.map((o) => (
                  <option key={o.id} value={o.id}>{o.name}</option>
                ))}
              </select>
            </div>
            <Button type="submit" disabled={saving} className="gap-2">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Save
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

function ManagersTab({
  managers,
  organisations,
  tabLoading,
  onRefresh,
  onEdit,
  onDelete,
  onOpenNew,
  dialogOpen,
  onDialogOpenChange,
  editingManager,
  onSaved,
}: {
  managers: User[];
  organisations: Organisation[];
  tabLoading: boolean;
  onRefresh: () => void;
  onEdit: (u: User) => void;
  onDelete: (id: string) => void;
  onOpenNew: () => void;
  dialogOpen: boolean;
  onDialogOpenChange: (open: boolean) => void;
  editingManager: User | null;
  onSaved: () => void;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const columns: ColumnDef<User>[] = [
    { accessorKey: "full_name", header: "Name", enableSorting: true, cell: ({ row }) => row.original.full_name || "—" },
    { accessorKey: "email", header: "Email", enableSorting: true },
    {
      accessorKey: "organisation_id",
      header: "Organisation",
      enableSorting: true,
      cell: ({ row }) => organisations.find((o) => o.id === row.original.organisation_id)?.name ?? "—",
    },
    {
      id: "actions",
      header: () => <span className="text-right w-full block">Actions</span>,
      enableSorting: false,
      cell: ({ row }) => (
        <div className="text-right">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => onEdit(row.original)} aria-label="Edit">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => onDelete(row.original.id)} aria-label="Deactivate">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];
  const table = useReactTable({
    data: managers,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Branch managers</CardTitle>
        <ManagerFormDialog open={dialogOpen} onOpenChange={onDialogOpenChange} editing={editingManager} organisations={organisations} onSaved={onSaved} trigger={<Button size="sm" onClick={onOpenNew}>Add manager</Button>} />
      </CardHeader>
      <CardContent>
        {tabLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-9 w-full" />
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (
        <>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className={header.column.getCanSort() ? "cursor-pointer select-none" : ""} onClick={header.column.getToggleSortingHandler()}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {header.column.getIsSorted() === "asc" ? " ↑" : header.column.getIsSorted() === "desc" ? " ↓" : ""}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                  No managers.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <div className="flex items-center justify-between px-2 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Rows per page</span>
            <Select value={`${table.getState().pagination.pageSize}`} onValueChange={(v) => table.setPageSize(Number(v))}>
              <SelectTrigger className="h-8 w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent side="top">
                {[10, 20, 30, 50].map((n) => (
                  <SelectItem key={n} value={`${n}`}>{n}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span>Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}</span>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        </>
        )}
      </CardContent>
    </Card>
  );
}

function ManagerFormDialog({
  open,
  onOpenChange,
  editing,
  organisations,
  onSaved,
  trigger,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: User | null;
  organisations: Organisation[];
  onSaved: () => void;
  trigger: React.ReactNode;
}) {
  const [email, setEmail] = useState(editing?.email ?? "");
  const [fullName, setFullName] = useState(editing?.full_name ?? "");
  const [password, setPassword] = useState("");
  const [organisationId, setOrganisationId] = useState(editing?.organisation_id ?? organisations[0]?.id ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setEmail(editing?.email ?? "");
      setFullName(editing?.full_name ?? "");
      setPassword("");
      setOrganisationId(editing?.organisation_id ?? organisations[0]?.id ?? "");
    }
  }, [open, editing, organisations]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await updateBranchManager(editing.id, { email, full_name: fullName || null, organisation_id: organisationId || null });
      else {
        if (!password) { alert("Password required"); setSaving(false); return; }
        await createBranchManager({ email, password, full_name: fullName || undefined, role: "branch_manager" as UserRole, organisation_id: organisationId || undefined });
      }
      onSaved();
      onOpenChange(false);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {trigger}
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit manager" : "Add branch manager"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="mgr-email">Email</Label>
              <Input id="mgr-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={!!editing} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mgr-name">Full name</Label>
              <Input id="mgr-name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            {!editing && (
              <div className="space-y-2">
                <Label htmlFor="mgr-password">Password</Label>
                <Input id="mgr-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required={!editing} />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="mgr-org">Organisation</Label>
              <select id="mgr-org" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm" value={organisationId} onChange={(e) => setOrganisationId(e.target.value)}>
                <option value="">—</option>
                {organisations.map((o) => (
                  <option key={o.id} value={o.id}>{o.name}</option>
                ))}
              </select>
            </div>
            <Button type="submit" disabled={saving} className="gap-2">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Save
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

function NotificationsTab({
  notifications,
  onRefresh,
  onResolve,
}: {
  notifications: ForgotPasswordNotification[];
  onRefresh: () => void;
  onResolve: (id: string) => Promise<void>;
}) {
  const [resolving, setResolving] = useState<string | null>(null);
  const pending = notifications.filter((n) => n.status === "pending");
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Forgot password requests
        </CardTitle>
        <Button variant="outline" size="sm" onClick={onRefresh}>Refresh</Button>
      </CardHeader>
      <CardContent>
        {pending.length === 0 ? (
          <p className="text-sm text-muted-foreground">No pending requests.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email / Phone</TableHead>
                <TableHead>User role</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pending.map((n) => (
                <TableRow key={n.id}>
                  <TableCell className="font-medium">{n.email_or_phone}</TableCell>
                  <TableCell>{n.user_role ?? "—"}</TableCell>
                  <TableCell>{new Date(n.created_at).toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" disabled={resolving === n.id} onClick={async () => { setResolving(n.id); await onResolve(n.id); onRefresh(); setResolving(null); }}>Mark resolved</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
