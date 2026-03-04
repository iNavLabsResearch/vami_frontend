"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { User } from "@/lib/api";
import {
  getStoredToken,
  setStoredToken,
  loginApi,
  fetchMe,
} from "@/lib/api";

type AuthState = {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const loadUser = useCallback(async (t: string) => {
    try {
      const u = await fetchMe(t);
      setUser(u);
    } catch {
      setStoredToken(null);
      setToken(null);
      setUser(null);
    }
  }, []);

  useEffect(() => {
    const t = getStoredToken();
    if (!t) {
      setLoading(false);
      return;
    }
    setToken(t);
    loadUser(t).finally(() => setLoading(false));
  }, [loadUser]);

  const login = useCallback(
    async (email: string, password: string) => {
      setError(null);
      try {
        const { access_token } = await loginApi(email, password);
        setStoredToken(access_token);
        setToken(access_token);
        const u = await fetchMe(access_token);
        setUser(u);
        toast.success("Welcome!", { description: `Signed in as ${u.email}` });
        if (u.role === "software_owner") router.push("/admin_dashboard");
        else if (u.role === "pump_owner") router.push("/pump_dashboard");
        else if (u.role === "branch_manager") router.push("/manager_dashboard");
        else router.push("/");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Login failed");
        throw err;
      }
    },
    [router],
  );

  const logout = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setUser(null);
    router.push("/login");
  }, [router]);

  const value = useMemo<AuthState>(
    () => ({
      user,
      token,
      loading,
      error,
      login,
      logout,
      clearError: () => setError(null),
    }),
    [user, token, loading, error, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

/** Dashboard path for each role */
export function dashboardPathForRole(role: User["role"]): string {
  if (role === "software_owner") return "/admin_dashboard";
  if (role === "pump_owner") return "/pump_dashboard";
  if (role === "branch_manager") return "/manager_dashboard";
  return "/";
}
