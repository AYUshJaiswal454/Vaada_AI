"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import CommitmentCard from "@/components/CommitmentCard";
import ActionCard from "@/components/ActionCard";
import { getSupabase, callApi } from "@/lib/supabaseClient";
import { bucketOf } from "@/lib/time";
import { SAMPLES } from "@/lib/samples";

const TZ = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "Asia/Kolkata";

const SOURCES = [
  { id: "email", label: "✉️ Email" },
  { id: "whatsapp", label: "💬 WhatsApp" },
  { id: "meeting", label: "📝 Meeting notes" },
];

const FILTERS = [
  { id: "open", label: "Open" },
  { id: "due_soon", label: "Due soon" },
  { id: "overdue", label: "Overdue" },
  { id: "done", label: "Kept" },
];

function nowWithOffset() {
  // ISO time with the user's real UTC offset, so "tomorrow" means tomorrow for them.
  const d = new Date();
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? "+" : "-";
  const pad = (n) => String(Math.floor(Math.abs(n))).padStart(2, "0");
  const local = new Date(d.getTime() + off * 60000).toISOString().slice(0, 19);
  return `${local}${sign}${pad(off / 60)}:${pad(off % 60)}`;
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const [commitments, setCommitments] = useState([]);
  const [actions, setActions] = useState([]);

  const [source, setSource] = useState("email");
  const [text, setText] = useState("");
  const [userName, setUserName] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [actingId, setActingId] = useState(null);
  const [filter, setFilter] = useState("open");
  const [digest, setDigest] = useState("");
  const [digestBusy, setDigestBusy] = useState(false);
  const [toast, setToast] = useState(null);
  const [, setTick] = useState(0);

  const notify = (msg, err = false) => {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 3500);
  };

  const load = useCallback(async () => {
    const supabase = getSupabase();
    const [{ data: cs }, { data: as }] = await Promise.all([
      supabase.from("commitments").select("*").order("deadline", { ascending: true, nullsFirst: false }),
      supabase.from("actions").select("*").eq("status", "awaiting_approval").order("created_at", { ascending: false }),
    ]);
    setCommitments(cs || []);
    setActions(as || []);
  }, []);

  useEffect(() => {
    const supabase = getSupabase();
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/login");
        return;
      }
      setUser(data.session.user);
      setReady(true);
      load();
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) router.replace("/login");
    });
    try {
      setUserName(localStorage.getItem("vaada:name") || "");
    } catch {}
    const t = setInterval(() => setTick((n) => n + 1), 60000); // refresh countdowns
    return () => {
      sub.subscription.unsubscribe();
      clearInterval(t);
    };
  }, [router, load]);

  function saveName(v) {
    setUserName(v);
    try {
      localStorage.setItem("vaada:name", v);
    } catch {}
  }

  async function extract() {
    if (!text.trim()) return notify("Paste some text first", true);
    setExtracting(true);
    try {
      const res = await callApi("/api/extract", { text, sourceType: source, userName, now: nowWithOffset(), timezone: TZ });
      const n = res.commitments?.length || 0;
      if (n === 0) notify(res.message || "No promises found");
      else {
        notify(`Found ${n} promise${n > 1 ? "s" : ""} ✨`);
        setText("");
        setFilter("open");
      }
      await load();
    } catch (e) {
      notify(e.message, true);
    } finally {
      setExtracting(false);
    }
  }

  async function act(c) {
    setActingId(c.id);
    try {
      const supabase = getSupabase();
      // Replace an older draft for the same promise, if any
      await supabase.from("actions").update({ status: "rejected" }).eq("commitment_id", c.id).eq("status", "awaiting_approval");
      await callApi("/api/act", { commitmentId: c.id, userName, now: nowWithOffset(), timezone: TZ });
      notify("Draft ready in the approval queue ⚡");
      await load();
    } catch (e) {
      notify(e.message, true);
    } finally {
      setActingId(null);
    }
  }

  async function setStatus(c, status) {
    const { error } = await getSupabase().from("commitments").update({ status }).eq("id", c.id);
    if (error) return notify(error.message, true);
    if (status === "done") notify("Promise kept ✅");
    load();
  }

  async function approve(action, payload) {
    const supabase = getSupabase();
    const { error } = await supabase.from("actions").update({ status: "approved", payload }).eq("id", action.id);
    if (error) return notify(error.message, true);
    await supabase.from("commitments").update({ status: "done" }).eq("id", action.commitment_id);
    notify("Approved — promise marked as kept ✅");
    load();
  }

  async function reject(action) {
    await getSupabase().from("actions").update({ status: "rejected" }).eq("id", action.id);
    load();
  }

  async function makeDigest() {
    setDigestBusy(true);
    try {
      const res = await callApi("/api/digest", { userName, now: nowWithOffset(), timezone: TZ });
      setDigest(res.digest);
    } catch (e) {
      notify(e.message, true);
    } finally {
      setDigestBusy(false);
    }
  }

  async function logout() {
    await getSupabase().auth.signOut();
    router.replace("/");
  }

  const groups = useMemo(() => {
    const g = { open: [], due_soon: [], overdue: [], done: [] };
    for (const c of commitments) {
      const b = bucketOf(c);
      if (b === "dismissed") continue;
      if (b === "done") g.done.push(c);
      else {
        g.open.push(c);
        if (b === "due_soon") g.due_soon.push(c);
        if (b === "overdue") g.overdue.push(c);
      }
    }
    return g;
  }, [commitments]);

  const byId = useMemo(() => Object.fromEntries(commitments.map((c) => [c.id, c])), [commitments]);
  const draftFor = useMemo(() => new Set(actions.map((a) => a.commitment_id)), [actions]);

  if (!ready) return <div className="loading-screen"><span className="spinner" /></div>;

  const list = groups[filter];

  return (
    <div className="container">
      <header className="dash-head">
        <Logo />
        <span className="spacer" />
        <span className="muted" style={{ fontSize: 14 }}>{user?.email}</span>
        <button className="btn btn-sm" onClick={logout}>Log out</button>
      </header>

      <div className="stats">
        <div className="stat"><div className="n">{groups.open.length}</div><div className="l">Open promises</div></div>
        <div className="stat warn"><div className="n">{groups.due_soon.length}</div><div className="l">Due in 48 h</div></div>
        <div className="stat bad"><div className="n">{groups.overdue.length}</div><div className="l">Overdue</div></div>
        <div className="stat info"><div className="n">{actions.length}</div><div className="l">Awaiting approval</div></div>
      </div>

      <div className="dash-grid">
        <aside className="sticky">
          <div className="card">
            <h3>Capture promises</h3>
            <p className="muted" style={{ marginTop: 0, fontSize: 14 }}>Paste an email thread, WhatsApp chat or meeting notes.</p>

            <div className="field">
              <label className="label">Your name (as it appears in the text)</label>
              <input className="input" value={userName} onChange={(e) => saveName(e.target.value)} placeholder="e.g. Ayush" />
            </div>

            <div className="row" style={{ marginBottom: 10 }}>
              <div className="seg">
                {SOURCES.map((s) => (
                  <button key={s.id} className={source === s.id ? "on" : ""} onClick={() => setSource(s.id)}>{s.label}</button>
                ))}
              </div>
            </div>

            <textarea className="textarea" value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste here…" />

            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn btn-sm btn-ghost" onClick={() => { setText(SAMPLES[source]); if (!userName) saveName("Ayush"); }}>
                Load sample
              </button>
              <span className="spacer" />
              <button className="btn btn-primary" onClick={extract} disabled={extracting}>
                {extracting ? <><span className="spinner" /> Reading…</> : "Find my promises"}
              </button>
            </div>
          </div>

          <div className="card">
            <div className="row">
              <h3>Daily brief</h3>
              <span className="spacer" />
              <button className="btn btn-sm" onClick={makeDigest} disabled={digestBusy}>
                {digestBusy ? <span className="spinner" /> : "✨ Generate"}
              </button>
            </div>
            {digest ? <div className="digest">{digest}</div> : <p className="dim" style={{ fontSize: 14, marginBottom: 0 }}>An AI summary of what you owe people today.</p>}
          </div>
        </aside>

        <main>
          {actions.length > 0 && (
            <section style={{ marginBottom: 26 }}>
              <div className="section-title">
                <h2>Approval queue</h2>
                <span className="chip violet">{actions.length} waiting</span>
              </div>
              <div className="list">
                {actions.map((a) => (
                  <ActionCard key={a.id} action={a} commitment={byId[a.commitment_id]} onApprove={approve} onReject={reject} />
                ))}
              </div>
            </section>
          )}

          <section>
            <div className="section-title wrap">
              <h2>Your promises</h2>
              <span className="spacer" />
              <div className="seg">
                {FILTERS.map((f) => (
                  <button key={f.id} className={filter === f.id ? "on" : ""} onClick={() => setFilter(f.id)}>
                    {f.label}<span className="cnt">{groups[f.id].length}</span>
                  </button>
                ))}
              </div>
            </div>

            {list.length === 0 ? (
              <div className="empty">
                {filter === "open"
                  ? "No open promises yet. Paste a conversation on the left — or click “Load sample”."
                  : "Nothing here."}
              </div>
            ) : (
              <div className="list">
                {list.map((c) => (
                  <CommitmentCard
                    key={c.id}
                    c={c}
                    hasDraft={draftFor.has(c.id)}
                    busy={actingId === c.id}
                    onAct={act}
                    onDone={(x) => setStatus(x, "done")}
                    onDismiss={(x) => setStatus(x, "dismissed")}
                    onReopen={(x) => setStatus(x, "pending")}
                  />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>

      {toast && <div className={`toast ${toast.err ? "err" : ""}`}>{toast.msg}</div>}
      <div style={{ height: 60 }} />
    </div>
  );
}
