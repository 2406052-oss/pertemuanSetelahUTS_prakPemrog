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
import type { AuthUser, StoredAccount } from "@/lib/types";
import {
  ACCOUNTS_STORAGE_KEY,
  DEMO_EMAIL,
  DEMO_PASSWORD,
  SESSION_STORAGE_KEY,
} from "@/lib/constants";

interface AuthContextValue {
  user: AuthUser | null;
  hydrated: boolean;
  login: (email: string, password: string, remember: boolean) => Promise<{ ok: boolean; message: string }>;
  register: (name: string, email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  logout: () => void;
  updateUser: (patch: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_USER: AuthUser = {
  name: "Raka Pratama",
  email: DEMO_EMAIL,
  role: "mahasiswa",
};

function readAccounts(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function readSession(): AuthUser | null {
  try {
    const raw =
      window.localStorage.getItem(SESSION_STORAGE_KEY) ??
      window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    return parsed?.email ? parsed : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(readSession());
    setHydrated(true);
  }, []);

  const persistSession = useCallback((nextUser: AuthUser, remember: boolean) => {
    const value = JSON.stringify(nextUser);
    if (remember) {
      window.localStorage.setItem(SESSION_STORAGE_KEY, value);
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, value);
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    setUser(nextUser);
  }, []);

  const login = useCallback(
    async (email: string, password: string, remember: boolean) => {
      const normalized = email.trim().toLowerCase();
      await new Promise((resolve) => setTimeout(resolve, 450));

      if (normalized === DEMO_EMAIL && password === DEMO_PASSWORD) {
        persistSession(DEMO_USER, remember);
        return { ok: true, message: "Selamat datang kembali, Raka!" };
      }

      const account = readAccounts().find(
        (item) => item.email.toLowerCase() === normalized,
      );
      if (!account || account.password !== password) {
        return { ok: false, message: "Email atau password tidak sesuai." };
      }

      persistSession(
        { name: account.name, email: account.email, role: "mahasiswa" },
        remember,
      );
      return { ok: true, message: `Selamat datang, ${account.name.split(" ")[0]}!` };
    },
    [persistSession],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      await new Promise((resolve) => setTimeout(resolve, 550));

      if (normalized === DEMO_EMAIL) {
        return { ok: false, message: "Email demo tidak bisa didaftarkan ulang." };
      }

      const accounts = readAccounts();
      if (accounts.some((item) => item.email.toLowerCase() === normalized)) {
        return { ok: false, message: "Email sudah terdaftar. Coba masuk saja." };
      }

      const account: StoredAccount = {
        name,
        email: normalized,
        password,
        role: "mahasiswa",
      };
      window.localStorage.setItem(
        ACCOUNTS_STORAGE_KEY,
        JSON.stringify([...accounts, account]),
      );
      persistSession({ name, email: normalized, role: "mahasiswa" }, true);
      return { ok: true, message: "Akun berhasil dibuat. Selamat bergabung!" };
    },
    [persistSession],
  );

  const logout = useCallback(() => {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    setUser(null);
  }, []);

  const updateUser = useCallback((patch: Partial<AuthUser>) => {
    setUser((current) => {
      if (!current) return current;
      const next = { ...current, ...patch };
      const raw =
        window.localStorage.getItem(SESSION_STORAGE_KEY) ??
        window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const storage = window.localStorage.getItem(SESSION_STORAGE_KEY)
          ? window.localStorage
          : window.sessionStorage;
        storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(next));
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ user, hydrated, login, register, logout, updateUser }),
    [user, hydrated, login, register, logout, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return context;
}

export function AuthGuard({ children }: { children: ReactNode }) {
  const { user, hydrated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !user) {
      router.replace("/login");
    }
  }, [hydrated, user, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="absolute size-12 animate-ping rounded-xl bg-primary/10" />
          <div className="relative flex size-12 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25">
            KF
          </div>
          <p className="text-sm text-muted-foreground">Memuat sesi kamu…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Mengalihkan ke halaman masuk…</p>
      </div>
    );
  }

  return <>{children}</>;
}
