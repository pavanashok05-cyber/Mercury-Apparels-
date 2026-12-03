import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import type { AuthUser } from "@/lib/types";

const SESSION_KEY = "mercury.session.v1";
const DEMO_EMAIL = "admin@mercuryapparels.com";
const DEMO_PASSWORD = "mercury123";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  mode: "supabase" | "demo";
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  demoEmail: string;
  demoPassword: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readDemoSession(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (supabase) {
      void supabase.auth.getSession().then(({ data }) => {
        const sessionUser = data.session?.user;
        setUser(
          sessionUser
            ? {
                id: sessionUser.id,
                email: sessionUser.email ?? "",
                displayName:
                  (sessionUser.user_metadata?.full_name as string | undefined) ??
                  "Mercury Admin",
              }
            : null,
        );
        setLoading(false);
      });

      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        const sessionUser = session?.user;
        setUser(
          sessionUser
            ? {
                id: sessionUser.id,
                email: sessionUser.email ?? "",
                displayName:
                  (sessionUser.user_metadata?.full_name as string | undefined) ??
                  "Mercury Admin",
              }
            : null,
        );
        setLoading(false);
      });

      return () => data.subscription.unsubscribe();
    }

    setUser(readDemoSession());
    setLoading(false);
    return undefined;
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw new Error(error.message);
      if (!data.user) throw new Error("Sign in failed. Please try again.");
      const authUser: AuthUser = {
        id: data.user.id,
        email: data.user.email ?? email,
        displayName:
          (data.user.user_metadata?.full_name as string | undefined) ??
          "Mercury Admin",
      };
      setUser(authUser);
      return;
    }

    if (
      email.trim().toLowerCase() !== DEMO_EMAIL ||
      password !== DEMO_PASSWORD
    ) {
      throw new Error("Those demo credentials are not correct.");
    }

    const demoUser: AuthUser = {
      id: "demo-admin",
      email: DEMO_EMAIL,
      displayName: "Mercury Admin",
    };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(demoUser));
    setUser(demoUser);
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      window.localStorage.removeItem(SESSION_KEY);
    }
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      mode: supabaseConfigured ? ("supabase" as const) : ("demo" as const),
      signIn,
      signOut,
      demoEmail: DEMO_EMAIL,
      demoPassword: DEMO_PASSWORD,
    }),
    [user, loading, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
