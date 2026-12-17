// Small wrapper around the Gemini REST API (no SDK needed).
// The API key stays on the server - it is never sent to the browser.

const BASE = "https://generativelanguage.googleapis.com/v1beta/models";

function model() {
  return process.env.GEMINI_MODEL || "gemini-3.6-flash";
}

// Our tasks are simple, so we ask the model to "think" as little as possible.
// This makes answers come back in seconds instead of minutes.
// Change with GEMINI_THINKING=low|medium|high, or "off" to send no setting.
function thinkingLevel() {
  return (process.env.GEMINI_THINKING || "low").toLowerCase();
}

async function post(body) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not set on the server.");
  const res = await fetch(`${BASE}/${model()}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(90_000), // never hang forever
  });
  const json = await res.json().catch(() => ({}));
  return { res, json };
}

async function callGemini(body) {
  const level = thinkingLevel();
  const withThinking =
    level === "off"
      ? body
      : { ...body, generationConfig: { ...(body.generationConfig || {}), thinkingConfig: { thinkingLevel: level } } };

  const started = Date.now();
  let { res, json } = await post(withThinking);

  // Some models may not accept thinkingConfig - retry once without it.
  if (!res.ok && level !== "off" && /thinking/i.test(json?.error?.message || "")) {
    ({ res, json } = await post(body));
  }
  console.log(`[gemini] ${model()} thinking=${level} ${res.status} in ${Date.now() - started}ms`);

  if (!res.ok) {
    throw new Error(json?.error?.message || `Gemini request failed (${res.status})`);
  }
  return json;
}

function firstParts(json) {
  return json?.candidates?.[0]?.content?.parts || [];
}

// 1) Structured output: ask Gemini to answer with JSON that matches a schema.
export async function generateJSON({ system, prompt, schema }) {
  const json = await callGemini({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });
  const text = firstParts(json).map((p) => p.text || "").join("");
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("The AI returned an unreadable answer. Please try again.");
  }
}

// 2) Function calling: give Gemini a list of tools and force it to pick one.
export async function chooseTool({ system, prompt, tools }) {
  const json = await callGemini({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    tools: [{ functionDeclarations: tools }],
    toolConfig: { functionCallingConfig: { mode: "ANY" } },
  });
  const parts = firstParts(json);
  const call = parts.find((p) => p.functionCall)?.functionCall;
  const thought = parts.map((p) => p.text || "").join(" ").trim();
  if (!call) throw new Error("The agent did not choose a tool. Please try again.");
  return { name: call.name, args: call.args || {}, thought };
}

// 3) Plain text answer.
export async function generateText({ system, prompt }) {
  const json = await callGemini({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts: [{ text: prompt }] }],
  });
  return firstParts(json).map((p) => p.text || "").join("").trim();
}
