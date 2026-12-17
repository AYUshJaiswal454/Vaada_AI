import { NextResponse } from "next/server";
import { getUserClient } from "@/lib/supabaseServer";
import { generateText } from "@/lib/gemini";

// POST /api/digest
// Builds a short "morning brief" of what the user has promised.

export async function POST(request) {
  const auth = await getUserClient(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const { supabase } = auth;

  const { userName = "", now, timezone = "Asia/Kolkata" } = await request.json();

  const { data: rows, error } = await supabase
    .from("commitments")
    .select("title, recipient, deadline, priority")
    .eq("status", "pending")
    .order("deadline", { ascending: true, nullsFirst: false })
    .limit(30);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (!rows.length) {
    return NextResponse.json({ digest: "You have no open promises. Clean slate! 🎉" });
  }

  try {
    const digest = await generateText({
      system: `You write a short, friendly daily brief (max 120 words) for ${userName || "the user"}.
Start with one line summary. Then a short list: overdue first, then due today, then this week. End with one practical tip for what to do first. Use plain text with "-" bullets, no markdown headings.`,
      prompt: `Now: ${now || new Date().toISOString()} (${timezone})
Open promises (JSON): ${JSON.stringify(rows)}`,
    });
    return NextResponse.json({ digest });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
