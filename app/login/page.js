"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { getSupabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    getSupabase().auth.getSession().then(({ data }) => {
      if (data.session) router.replace("/dashboard");
    });
  }, [router]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const supabase = getSupabase();
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (!data.session) {
          setMsg({ ok: true, text: "Account created! Check your email to confirm, then sign in." });
          setMode("signin");
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      router.replace("/dashboard");
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container">
      <nav className="nav"><Logo /></nav>
      <div className="auth-wrap">
        <form className="card auth-card" onSubmit={submit}>
          <h1>{mode === "signin" ? "Welcome back" : "Create your account"}</h1>
          <p className="muted" style={{ marginTop: 0, marginBottom: 20 }}>
            {mode === "signin" ? "Sign in to see your promises." : "Free. Takes 10 seconds."}
          </p>
          {msg && <div className={`notice ${msg.ok ? "ok" : "err"}`}>{msg.text}</div>}
          <div className="field">
            <label className="label" htmlFor="email">Email</label>
            <input id="email" className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="field">
            <label className="label" htmlFor="password">Password</label>
            <input id="password" className="input" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />
          </div>
          <button className="btn btn-primary" style={{ width: "100%", marginTop: 6 }} disabled={busy}>
            {busy ? <span className="spinner" /> : mode === "signin" ? "Sign in" : "Sign up"}
          </button>
          <p className="muted" style={{ textAlign: "center", fontSize: 14, marginBottom: 0 }}>
            {mode === "signin" ? "New here? " : "Already have an account? "}
            <a href="#" style={{ color: "var(--accent)" }} onClick={(e) => { e.preventDefault(); setMode(mode === "signin" ? "signup" : "signin"); setMsg(null); }}>
              {mode === "signin" ? "Create an account" : "Sign in"}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
