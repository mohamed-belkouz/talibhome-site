"use client";
import { useState } from "react";
import Link from "next/link";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { useAuth } from "@/components/AuthContext";
import { useLang } from "@/lib/i18n";
export default function Compte() {
  const { t } = useLang();
  const { user, role, loading } = useAuth();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in"); const [msg, setMsg] = useState("");
  const sb = getSupabase();
  const google = async () => { if (sb) await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: window.location.origin + "/compte" } }); };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!sb) return;
    const r = mode === "in" ? await sb.auth.signInWithPassword({ email, password }) : await sb.auth.signUp({ email, password });
    setMsg(r.error ? "❌ " + r.error.message : mode === "up" ? t("account_created") : t("account_welcome"));
  };
  return (
    <div className="wrap" style={{ padding: "44px 18px", maxWidth: 520 }}>
      <h1 className="serif" style={{ fontSize: 36, color: "#0b3d2e" }}>{t("account_title")}</h1>
      {!supabaseConfigured && <p style={{ background: "#fff7e0", border: "1px solid #e5cf8f", padding: 16, borderRadius: 14 }}>{t("account_no_db")}</p>}
      {loading ? <p>{t("loading")}</p> : user ? (
        <div style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 20, padding: 26 }}>
          <p>{t("account_connected")} <strong dir="ltr">{user.email}</strong> — {t("account_role")} <strong>{role}</strong></p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/favoris" className="btn btn-outline">{t("favorites_title")}</Link>
            <Link href="/publier" className="btn btn-outline">{t("nav_publish")}</Link>
            {role === "admin" && <Link href="/admin" className="btn">{t("nav_admin")}</Link>}
            <button className="btn" style={{ background: "#8b2e2e" }} onClick={() => sb?.auth.signOut()}>{t("account_logout")}</button>
          </div>
        </div>
      ) : (
        <div style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 20, padding: 26 }}>
          <button className="btn" style={{ width: "100%", justifyContent: "center", background: "#fff", color: "#1c2321", border: "2px solid #ddd3c2" }} onClick={google} disabled={!supabaseConfigured}>{t("account_google")}</button>
          <p style={{ textAlign: "center", color: "#9ca3af" }}>{t("account_or_email")}</p>
          <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
            <div><label className="lbl">{t("account_email")}</label><input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div><label className="lbl">{t("account_password")}</label><input className="input" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
            <button className="btn" disabled={!supabaseConfigured} style={{ justifyContent: "center" }}>{mode === "in" ? t("account_signin") : t("account_signup")}</button>
          </form>
          <p style={{ textAlign: "center" }}>
            <button onClick={() => setMode(mode === "in" ? "up" : "in")} style={{ background: "none", border: "none", color: "#0b3d2e", fontWeight: 700, cursor: "pointer" }}>
              {mode === "in" ? t("account_no_account") : t("account_have_account")}
            </button>
          </p>
          {msg && <p style={{ fontWeight: 600 }}>{msg}</p>}
        </div>
      )}
    </div>
  );
}
