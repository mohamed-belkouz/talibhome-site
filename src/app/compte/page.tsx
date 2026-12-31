"use client";
import { useState } from "react";
import Link from "next/link";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { useAuth } from "@/components/AuthContext";
export default function Compte() {
  const { user, role, loading } = useAuth();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in"); const [msg, setMsg] = useState("");
  const sb = getSupabase();
  const google = async () => { if (sb) await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: window.location.origin + "/compte" } }); };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!sb) return;
    const r = mode === "in" ? await sb.auth.signInWithPassword({ email, password }) : await sb.auth.signUp({ email, password });
    setMsg(r.error ? "❌ " + r.error.message : mode === "up" ? "✅ Compte créé, vérifiez votre e-mail si demandé." : "✅ Bienvenue !");
  };
  return (
    <div className="wrap" style={{ padding: "44px 18px", maxWidth: 520 }}>
      <h1 className="serif" style={{ fontSize: 36, color: "#0b3d2e" }}>Mon compte</h1>
      {!supabaseConfigured && <p style={{ background: "#fff7e0", border: "1px solid #e5cf8f", padding: 16, borderRadius: 14 }}>⚠️ Base de données pas encore connectée : ajoutez les clés Supabase (voir README) pour activer les comptes.</p>}
      {loading ? <p>Chargement…</p> : user ? (
        <div style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 20, padding: 26 }}>
          <p>Connecté en tant que <strong>{user.email}</strong> — rôle : <strong>{role}</strong></p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/favoris" className="btn btn-outline">♥ Mes favoris</Link>
            <Link href="/publier" className="btn btn-outline">Déposer une annonce</Link>
            {role === "admin" && <Link href="/admin" className="btn">Admin</Link>}
            <button className="btn" style={{ background: "#8b2e2e" }} onClick={() => sb?.auth.signOut()}>Se déconnecter</button>
          </div>
        </div>
      ) : (
        <div style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 20, padding: 26 }}>
          <button className="btn" style={{ width: "100%", justifyContent: "center", background: "#fff", color: "#1c2321", border: "2px solid #ddd3c2" }} onClick={google} disabled={!supabaseConfigured}>Continuer avec Google</button>
          <p style={{ textAlign: "center", color: "#9ca3af" }}>— ou par e-mail —</p>
          <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
            <div><label className="lbl">E-mail</label><input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div><label className="lbl">Mot de passe</label><input className="input" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
            <button className="btn" disabled={!supabaseConfigured} style={{ justifyContent: "center" }}>{mode === "in" ? "Se connecter" : "Créer un compte"}</button>
          </form>
          <p style={{ textAlign: "center" }}>
            <button onClick={() => setMode(mode === "in" ? "up" : "in")} style={{ background: "none", border: "none", color: "#0b3d2e", fontWeight: 700, cursor: "pointer" }}>
              {mode === "in" ? "Pas de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
            </button>
          </p>
          {msg && <p style={{ fontWeight: 600 }}>{msg}</p>}
        </div>
      )}
    </div>
  );
}
