import { NextResponse } from "next/server";
import { getUserClient } from "@/lib/supabaseServer";
import { chooseTool } from "@/lib/gemini";

// POST /api/act
// Step 2 of the agent: look at one commitment, CHOOSE the right tool
// (Gemini function calling) and prepare the work. Nothing is sent yet -
// the result goes into the approval queue.

const TOOLS = [
  {
    name: "draft_email",
    description: "Write the follow-up email that fulfils the promise (e.g. sending a file, a reply, an update).",
    parameters: {
      type: "OBJECT",
      properties: {
        to: { type: "STRING", description: "Recipient email if known, else empty string" },
        subject: { type: "STRING" },
        body: { type: "STRING", description: "Full, polite, ready-to-send email body. Mention attachments if the promise was to send a file." },
      },
      required: ["to", "subject", "body"],
    },
  },
  {
    name: "create_calendar_event",
    description: "Create a meeting or call when the promise was to set up time / schedule something.",
    parameters: {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        start_iso: { type: "STRING", description: "ISO 8601 start time with offset" },
        duration_minutes: { type: "INTEGER" },
        attendees: { type: "ARRAY", items: { type: "STRING" }, description: "Attendee emails if known" },
        description: { type: "STRING", description: "Agenda for the meeting" },
      },
      required: ["title", "start_iso", "duration_minutes", "description"],
    },
  },
  {
    name: "draft_document",
    description: "Write a first draft of a document the user promised to prepare (report, notes, proposal, plan, summary).",
    parameters: {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        content_markdown: { type: "STRING", description: "A useful first draft in Markdown with headings and bullet points." },
      },
      required: ["title", "content_markdown"],
    },
  },
  {
    name: "set_reminder",
    description: "Only when the promise needs the user to do something offline (pay, call, buy, visit) and no draft can help.",
    parameters: {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        remind_at_iso: { type: "STRING", description: "ISO 8601 time, a bit before the deadline" },
        note: { type: "STRING" },
      },
      required: ["title", "remind_at_iso", "note"],
    },
  },
];

const SYSTEM = `You are the action agent of Vaada AI. For the commitment given, pick exactly ONE tool that best fulfils it and fill its arguments completely.
- Promise to send/share/reply/update -> draft_email.
- Promise to set up time/call/meeting -> create_calendar_event (pick a sensible slot before the deadline, during working hours 10:00-18:00 local time).
- Promise to prepare/write a document -> draft_document.
- Anything offline -> set_reminder.
Write in a natural Indian-English professional tone. Sign emails with the user's name if given. Never invent facts you don't know; use clear [placeholders] instead.`;

export async function POST(request) {
  const auth = await getUserClient(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const { supabase } = auth;

  const { commitmentId, userName = "", now, timezone = "Asia/Kolkata" } = await request.json();
  if (!commitmentId) return NextResponse.json({ error: "commitmentId is required" }, { status: 400 });

  const { data: c, error } = await supabase.from("commitments").select("*").eq("id", commitmentId).single();
  if (error || !c) return NextResponse.json({ error: "Commitment not found" }, { status: 404 });

  try {
    const { name, args, thought } = await chooseTool({
      system: SYSTEM,
      tools: TOOLS,
      prompt: `User name: ${userName || "(unknown)"}
Current date-time: ${now || new Date().toISOString()} (timezone ${timezone})

Commitment: ${c.title}
Details: ${c.description || "-"}
Promised to: ${c.recipient || "-"} ${c.recipient_email ? `<${c.recipient_email}>` : ""}
Deadline: ${c.deadline || "none"}
Original sentence: "${c.source_excerpt || "-"}"`,
    });

    // Some models return "\\n" as literal text - turn it into real line breaks.
    const clean = (v) =>
      typeof v === "string" ? v.replace(/\\r\\n|\\n/g, "\n").replace(/\\t/g, "  ") : Array.isArray(v) ? v.map(clean) : v;
    const payload = Object.fromEntries(Object.entries(args).map(([k, v]) => [k, clean(v)]));

    const { data: action, error: insErr } = await supabase
      .from("actions")
      .insert({ commitment_id: c.id, tool: name, payload, reasoning: thought || null })
      .select()
      .single();
    if (insErr) throw new Error(insErr.message);

    return NextResponse.json({ action });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
