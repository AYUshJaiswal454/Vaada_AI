"use client";

import { bucketOf, countdown, prettyDate } from "@/lib/time";

const SOURCE_ICON = { email: "✉️ Email", whatsapp: "💬 WhatsApp", meeting: "📝 Meeting", other: "📄 Text" };
const BUCKET_CHIP = { overdue: "red", due_soon: "amber", pending: "blue", done: "green", dismissed: "" };
const PRIORITY_CHIP = { high: "red", medium: "amber", low: "" };

export default function CommitmentCard({ c, hasDraft, busy, onAct, onDone, onDismiss, onReopen }) {
  const bucket = bucketOf(c);
  const closed = c.status === "done" || c.status === "dismissed";

  return (
    <div className={`cm ${bucket}`}>
      <div className="row" style={{ alignItems: "flex-start" }}>
        <div className="cm-title">{c.title}</div>
        <span className="spacer" />
        <span className={`chip ${BUCKET_CHIP[bucket]}`}>
          {c.status === "done" ? "Kept ✓" : c.status === "dismissed" ? "Dismissed" : countdown(c.deadline)}
        </span>
      </div>

      <div className="meta">
        {c.recipient && <span>To: <b style={{ color: "var(--text)" }}>{c.recipient}</b></span>}
        <span>· {prettyDate(c.deadline)}</span>
        <span className="chip">{SOURCE_ICON[c.source_type] || c.source_type}</span>
        <span className={`chip ${PRIORITY_CHIP[c.priority]}`}>{c.priority} priority</span>
        {typeof c.confidence === "number" && <span className="chip">{Math.round(c.confidence * 100)}% sure</span>}
      </div>

      {c.description && <div className="muted" style={{ fontSize: 14 }}>{c.description}</div>}
      {c.source_excerpt && <div className="quote">&ldquo;{c.source_excerpt}&rdquo;</div>}

      <div className="actions-row">
        {!closed && (
          <>
            <button className="btn btn-primary btn-sm" onClick={() => onAct(c)} disabled={busy}>
              {busy ? <><span className="spinner" /> Agent working…</> : hasDraft ? "⚡ Redo the work" : "⚡ Let Vaada do it"}
            </button>
            <button className="btn btn-sm" onClick={() => onDone(c)}>✓ Mark kept</button>
            <button className="btn btn-sm btn-ghost btn-danger" onClick={() => onDismiss(c)}>Dismiss</button>
          </>
        )}
        {closed && (
          <button className="btn btn-sm btn-ghost" onClick={() => onReopen(c)}>↺ Reopen</button>
        )}
      </div>
    </div>
  );
}
