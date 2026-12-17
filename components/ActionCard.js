"use client";

import { useState } from "react";
import { gmailComposeUrl, googleCalendarUrl, icsFile, downloadBlob } from "@/lib/links";

const TOOL_LABEL = {
  draft_email: "✉️ Email draft",
  create_calendar_event: "📅 Calendar invite",
  draft_document: "📄 Document draft",
  set_reminder: "⏰ Reminder",
};

// Convert an ISO string to the value format of <input type="datetime-local">
function toLocalInput(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
}
function fromLocalInput(v) {
  return v ? new Date(v).toISOString() : null;
}

export default function ActionCard({ action, commitment, onApprove, onReject }) {
  const [p, setP] = useState(action.payload || {});
  const set = (k) => (e) => setP({ ...p, [k]: e.target.value });

  function approve() {
    const tool = action.tool;
    if (tool === "draft_email") {
      window.open(gmailComposeUrl({ to: p.to, subject: p.subject, body: p.body }), "_blank");
    } else if (tool === "create_calendar_event") {
      const attendees = Array.isArray(p.attendees) ? p.attendees : String(p.attendees || "").split(",").map((s) => s.trim()).filter(Boolean);
      window.open(
        googleCalendarUrl({ title: p.title, start: p.start_iso, durationMinutes: p.duration_minutes, details: p.description, attendees }),
        "_blank"
      );
    } else if (tool === "draft_document") {
      navigator.clipboard?.writeText(p.content_markdown || "").catch(() => {});
      downloadBlob(new Blob([`# ${p.title}\n\n${p.content_markdown || ""}`], { type: "text/markdown" }), `${(p.title || "document").replace(/[^\w\- ]+/g, "")}.md`);
    } else if (tool === "set_reminder") {
      window.open(googleCalendarUrl({ title: `⏰ ${p.title}`, start: p.remind_at_iso, durationMinutes: 15, details: p.note }), "_blank");
    }
    onApprove(action, p);
  }

  function downloadIcs() {
    const start = action.tool === "set_reminder" ? p.remind_at_iso : p.start_iso;
    downloadBlob(icsFile({ title: p.title, start, durationMinutes: p.duration_minutes || 15, details: p.description || p.note }), "vaada-event.ics");
  }

  const approveLabel = {
    draft_email: "Approve & open in Gmail",
    create_calendar_event: "Approve & add to Google Calendar",
    draft_document: "Approve, copy & download .md",
    set_reminder: "Approve & add reminder",
  }[action.tool];

  return (
    <div className="act">
      <div className="tool">{TOOL_LABEL[action.tool] || action.tool} · needs your approval</div>
      <div className="for">For promise: <b style={{ color: "var(--text)" }}>{commitment?.title || "—"}</b></div>
      {action.reasoning && <div className="why">Agent note: {action.reasoning}</div>}

      {action.tool === "draft_email" && (
        <>
          <div className="field"><label className="label">To</label><input className="input" value={p.to || ""} onChange={set("to")} placeholder="name@example.com" /></div>
          <div className="field"><label className="label">Subject</label><input className="input" value={p.subject || ""} onChange={set("subject")} /></div>
          <div className="field"><label className="label">Body</label><textarea className="textarea" value={p.body || ""} onChange={set("body")} /></div>
        </>
      )}

      {action.tool === "create_calendar_event" && (
        <>
          <div className="field"><label className="label">Title</label><input className="input" value={p.title || ""} onChange={set("title")} /></div>
          <div className="row">
            <div className="field" style={{ flex: 2 }}>
              <label className="label">Start</label>
              <input className="input" type="datetime-local" value={toLocalInput(p.start_iso)} onChange={(e) => setP({ ...p, start_iso: fromLocalInput(e.target.value) })} />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label className="label">Minutes</label>
              <input className="input" type="number" min="5" value={p.duration_minutes || 30} onChange={set("duration_minutes")} />
            </div>
          </div>
          <div className="field">
            <label className="label">Attendees (comma separated)</label>
            <input className="input" value={Array.isArray(p.attendees) ? p.attendees.join(", ") : p.attendees || ""} onChange={set("attendees")} />
          </div>
          <div className="field"><label className="label">Agenda</label><textarea className="textarea" style={{ minHeight: 90 }} value={p.description || ""} onChange={set("description")} /></div>
        </>
      )}

      {action.tool === "draft_document" && (
        <>
          <div className="field"><label className="label">Title</label><input className="input" value={p.title || ""} onChange={set("title")} /></div>
          <div className="field"><label className="label">Draft (Markdown)</label><textarea className="textarea" style={{ minHeight: 240 }} value={p.content_markdown || ""} onChange={set("content_markdown")} /></div>
        </>
      )}

      {action.tool === "set_reminder" && (
        <>
          <div className="field"><label className="label">Reminder</label><input className="input" value={p.title || ""} onChange={set("title")} /></div>
          <div className="field">
            <label className="label">Remind me at</label>
            <input className="input" type="datetime-local" value={toLocalInput(p.remind_at_iso)} onChange={(e) => setP({ ...p, remind_at_iso: fromLocalInput(e.target.value) })} />
          </div>
          <div className="field"><label className="label">Note</label><input className="input" value={p.note || ""} onChange={set("note")} /></div>
        </>
      )}

      <div className="actions-row">
        <button className="btn btn-primary btn-sm" onClick={approve}>✓ {approveLabel}</button>
        {(action.tool === "create_calendar_event" || action.tool === "set_reminder") && (
          <button className="btn btn-sm" onClick={downloadIcs}>⬇ .ics file</button>
        )}
        <button className="btn btn-sm btn-ghost btn-danger" onClick={() => onReject(action)}>Reject</button>
      </div>
    </div>
  );
}
