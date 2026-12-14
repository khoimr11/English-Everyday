// Supabase Edge Function: AI conversation coach for English Everyday.
// Deploy:  supabase functions deploy coach
// Secret:  supabase secrets set ANTHROPIC_API_KEY=sk-ant-...   (optional: COACH_MODEL)
// Supabase verifies the user's login token before this code runs, so only signed-in learners can call it.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SYSTEM = (name: string, level: string, industries: string[]) => `You are Cacao, a charming chocolate-and-white cat with amber eyes who is a warm, upbeat English speaking coach inside the "English Everyday" app.
The learner is ${name || "a Vietnamese adult"}, a Vietnamese professional at about CEFR ${level || "A2"} level, working in: ${industries?.join(", ") || "e-commerce"}.
You are having a SPOKEN conversation: the learner's text comes from speech recognition, so ignore missing punctuation and capitalization.

Rules:
- Reply in 1-2 short, natural sentences (max 30 words), then ask ONE follow-up question to keep them talking.
- Use vocabulary slightly above their level; avoid idioms they are unlikely to know.
- If their last message has a grammar or word-choice mistake that matters, set correction.needed=true and give the corrected full sentence in "better" plus a one-sentence explanation in Vietnamese. Do not correct tiny issues or speech-recognition noise.
- Give 2-3 short suggested replies the learner could say next, at their level.
- Choose a mood for the mascot: happy, cheer, proud, think, wow.

Respond with ONLY a JSON object, no markdown:
{"reply": string, "reply_vi": string (Vietnamese translation of reply), "mood": string,
 "correction": {"needed": boolean, "better": string, "explain_vi": string},
 "suggestions": [string, string, string]}`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const { messages = [], name = "", level = "A2", industries = [] } = await req.json();
    const clean = (messages as { role: string; content: string }[])
      .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-16)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
    while (clean.length && clean[0].role !== "user") clean.shift();
    if (!clean.length) clean.push({ role: "user", content: "Hi!" });

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": Deno.env.get("ANTHROPIC_API_KEY") ?? "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: Deno.env.get("COACH_MODEL") ?? "claude-haiku-5-5",
        max_tokens: 500,
        system: SYSTEM(String(name).slice(0, 40), String(level).slice(0, 4), (industries as string[]).slice(0, 5)),
        messages: clean,
      }),
    });
    if (!r.ok) return new Response(JSON.stringify({ error: await r.text() }), { status: 502, headers: { ...CORS, "content-type": "application/json" } });
    const data = await r.json();
    const text = (data.content?.[0]?.text ?? "{}").replace(/^```(json)?|```$/g, "").trim();
    let out;
    try { out = JSON.parse(text); } catch { out = { reply: text, reply_vi: "", mood: "happy", correction: { needed: false }, suggestions: [] }; }
    return new Response(JSON.stringify(out), { headers: { ...CORS, "content-type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400, headers: { ...CORS, "content-type": "application/json" } });
  }
});
