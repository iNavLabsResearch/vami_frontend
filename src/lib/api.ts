const getApiUrl = () => {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_VAMI_API_URL || "http://localhost:8000";
  }
  return process.env.NEXT_PUBLIC_VAMI_API_URL || "http://localhost:8000";
};

export const VAMI_API_URL = getApiUrl();

export type UserRole = "software_owner" | "pump_owner" | "branch_manager";

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  organisation_id: string | null;
  is_active: boolean;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

const TOKEN_KEY = "vami_token";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function loginApi(email: string, password: string): Promise<TokenResponse> {
  const res = await fetch(`${VAMI_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Login failed");
  }
  return res.json();
}

export async function fetchMe(token: string): Promise<User> {
  const res = await fetch(`${VAMI_API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    if (res.status === 401) return null as unknown as User;
    throw new Error("Failed to load user");
  }
  return res.json();
}

export async function forgotPasswordApi(emailOrPhone: string): Promise<void> {
  const res = await fetch(`${VAMI_API_URL}/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email_or_phone: emailOrPhone }),
  });
  if (!res.ok) throw new Error("Request failed");
}

export interface AdminStats {
  assets_count: number;
  cash_managed_count: number;
  organisations_count: number;
  managers_count: number;
}

export interface Organisation {
  id: string;
  name: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  created_at: string;
  updated_at: string;
}

export interface Pump {
  id: string;
  organisation_id: string;
  name: string;
  location?: string;
  created_at: string;
  updated_at: string;
}

export interface ForgotPasswordNotification {
  id: string;
  email_or_phone: string;
  user_id?: string;
  user_role?: string;
  organisation_id?: string;
  status: string;
  created_at: string;
  resolved_at?: string;
}

async function authFetch(path: string, init?: RequestInit) {
  const t = getStoredToken();
  if (!t) throw new Error("Not authenticated");
  const res = await fetch(`${VAMI_API_URL}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Request failed");
  }
  return res;
}

export async function getAdminStats(): Promise<AdminStats> {
  const res = await authFetch("/admin/stats");
  return res.json();
}

export async function listOrganisations(): Promise<Organisation[]> {
  const res = await authFetch("/admin/organisations");
  return res.json();
}

export async function createOrganisation(data: { name: string; address?: string; city?: string; state?: string; country?: string }) {
  const res = await authFetch("/admin/organisations", { method: "POST", body: JSON.stringify(data) });
  return res.json();
}

export async function updateOrganisation(id: string, data: Partial<Organisation>) {
  const res = await authFetch(`/admin/organisations/${id}`, { method: "PUT", body: JSON.stringify(data) });
  return res.json();
}

export async function deleteOrganisation(id: string) {
  await authFetch(`/admin/organisations/${id}`, { method: "DELETE" });
}

export async function getOrganisation(orgId: string): Promise<Organisation> {
  const res = await authFetch(`/admin/organisations/${orgId}`);
  return res.json();
}

export async function listOrganisationPumps(orgId: string): Promise<Pump[]> {
  const res = await authFetch(`/admin/organisations/${orgId}/pumps`);
  return res.json();
}

export async function listPumpOwners(): Promise<User[]> {
  const res = await authFetch("/admin/pump-owners");
  return res.json();
}

export async function createPumpOwner(data: { email: string; password: string; full_name?: string; role: UserRole; organisation_id?: string }) {
  const res = await authFetch("/admin/pump-owners", { method: "POST", body: JSON.stringify(data) });
  return res.json();
}

export async function updatePumpOwner(id: string, data: Partial<Pick<User, "email" | "full_name" | "organisation_id" | "is_active">>) {
  const res = await authFetch(`/admin/pump-owners/${id}`, { method: "PUT", body: JSON.stringify(data) });
  return res.json();
}

export async function deletePumpOwner(id: string) {
  await authFetch(`/admin/pump-owners/${id}`, { method: "DELETE" });
}

export async function listBranchManagers(): Promise<User[]> {
  const res = await authFetch("/admin/branch-managers");
  return res.json();
}

export async function createBranchManager(data: { email: string; password: string; full_name?: string; role: UserRole; organisation_id?: string }) {
  const res = await authFetch("/admin/branch-managers", { method: "POST", body: JSON.stringify(data) });
  return res.json();
}

export async function updateBranchManager(id: string, data: Partial<Pick<User, "email" | "full_name" | "organisation_id" | "is_active">>) {
  const res = await authFetch(`/admin/branch-managers/${id}`, { method: "PUT", body: JSON.stringify(data) });
  return res.json();
}

export async function deleteBranchManager(id: string) {
  await authFetch(`/admin/branch-managers/${id}`, { method: "DELETE" });
}

export async function listNotifications(): Promise<ForgotPasswordNotification[]> {
  const res = await authFetch("/admin/notifications");
  return res.json();
}

export async function resolveNotification(id: string) {
  await authFetch(`/admin/notifications/${id}`, { method: "PATCH", body: JSON.stringify({ status: "resolved" }) });
}
