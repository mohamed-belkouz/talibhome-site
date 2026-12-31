"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabase } from "@/lib/supabase";
const Ctx = createContext<{ user: User | null; role: string | null; loading: boolean }>({ user: null, role: null, loading: true });
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) { setLoading(false); return; }
    const load = async (u: User | null) => {
      setUser(u);
      if (u) { const { data } = await sb.from("profiles").select("role").eq("id", u.id).single(); setRole(data?.role ?? "user"); }
      else setRole(null);
      setLoading(false);
    };
    sb.auth.getSession().then(({ data }) => load(data.session?.user ?? null));
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => load(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);
  return <Ctx.Provider value={{ user, role, loading }}>{children}</Ctx.Provider>;
}
