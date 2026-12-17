import { NextResponse } from "next/server";
import { getUserClient } from "@/lib/supabaseServer";
import { generateJSON } from "@/lib/gemini";

// POST /api/extract
// Step 1 of the agent: read pasted text and find the promises the USER made.

const SCHEMA = {
  type: "OBJECT",
  properties: {
    commitments: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING", description: "Short action, e.g. 'Send Q3 report to Riya'" },
          description: { type: "STRING", description: "One or two lines of context" },
          recipient: { type: "STRING", description: "Who the promise was made to", nullable: true },
          recipient_email: { type: "STRING", description: "Email of that person if present in the text", nullable: true },
          deadline: { type: "STRING", description: "ISO 8601 date-time with offset, or null if none", nullable: true },
          priority: { type: "STRING", enum: ["low", "medium", "high"] },
          category: {
            type: "STRING",
            enum: ["send_document", "schedule_meeting", "reply", "task", "payment", "other"],
          },
          source_excerpt: { type: "STRING", description: "The exact sentence where the promise was made" },
          confidence: { type: "NUMBER", description: "0 to 1, how sure you are this is a real commitment" },
        },
        required: ["title", "priority", "category", "source_excerpt", "confidence"],
      },
    },
  },
  required: ["commitments"],
};

const SYSTEM = `You are Vaada AI, an assistant that finds commitments (promises) inside emails, chat logs and meeting notes.
Rules:
- Only extract promises made BY THE USER (the person named in the prompt), e.g. "I'll send...", "will share by Friday", "let me set up a call", "I'll pay you tomorrow".
- Ignore promises made by other people, questions, vague wishes ("we should catch up sometime") and things already done.
- Resolve relative dates ("tomorrow", "by Friday", "EOD", "next week") against the current date-time and timezone given. "EOD" means 18:00 local time. If only a day is given, use 18:00 local time.
- If there is no time signal at all, deadline must be null.
- priority: high if due within 24 hours or the language is urgent; low if casual.
- Keep titles short and start with a verb.
- Return an empty list if there are no commitments.`;

export async function POST(request) {
  const auth = await getUserClient(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const { supabase } = auth;

  const { text, sourceType = "email", userName = "", now, timezone = "Asia/Kolkata" } = await request.json();

  if (!text || text.trim().length < 10) {
    return NextResponse.json({ error: "Paste a bit more text first." }, { status: 400 });
  }
  if (text.length > 15000) {
    return NextResponse.json({ error: "Text is too long (max 15,000 characters)." }, { status: 400 });
  }
  const source = ["email", "whatsapp", "meeting", "other"].includes(sourceType) ? sourceType : "other";

  try {
    const result = await generateJSON({
      system: SYSTEM,
      schema: SCHEMA,
      prompt: `The user is: ${userName || "the sender of the messages written in first person"}
Current date-time: ${now || new Date().toISOString()} (timezone ${timezone})
Source type: ${source}

--- TEXT START ---
${text}
--- TEXT END ---`,
    });

    const items = (result.commitments || []).filter((c) => (c.confidence ?? 1) >= 0.4);
    if (items.length === 0) {
      return NextResponse.json({ commitments: [], message: "No promises found in this text." });
    }

    const rows = items.map((c) => {
      const d = c.deadline ? new Date(c.deadline) : null;
      return {
        title: c.title,
        description: c.description || null,
        recipient: c.recipient || null,
        recipient_email: c.recipient_email || null,
        deadline: d && !isNaN(d) ? d.toISOString() : null,
        priority: c.priority || "medium",
        category: c.category || "other",
        source_type: source,
        source_excerpt: c.source_excerpt || null,
        confidence: c.confidence ?? null,
      };
    });

    const { data, error } = await supabase.from("commitments").insert(rows).select();
    if (error) throw new Error(error.message);

    return NextResponse.json({ commitments: data });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
