const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json"
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: corsHeaders });

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Authentication required" }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const openaiApiKey = Deno.env.get("OPENAI_API_KEY");
  if (!supabaseUrl || !supabaseAnonKey || !openaiApiKey) {
    return json({ error: "The SX IA service is not configured" }, 503);
  }

  // Validate that the bearer token belongs to a real signed-in SX FIT user.
  const authCheck = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: { apikey: supabaseAnonKey, Authorization: authorization }
  });
  if (!authCheck.ok) return json({ error: "Invalid session" }, 401);

  let body: { messages?: Array<{ role?: string; content?: string }> };
  try { body = await request.json(); }
  catch { return json({ error: "Invalid JSON body" }, 400); }

  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
    return json({ error: "Send between 1 and 12 messages" }, 400);
  }

  const messages = [];
  for (const message of body.messages) {
    if (!message || !["user", "assistant"].includes(message.role || "") ||
        typeof message.content !== "string" || !message.content.trim() ||
        message.content.length > 2000) {
      return json({ error: "Invalid message format" }, 400);
    }
    messages.push({ role: message.role, content: message.content.trim() });
  }

  try {
    const aiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiApiKey}`
      },
      body: JSON.stringify({
        model: "gpt-6.2-sol",
        instructions: "Você é a SX IA, assistente fitness do aplicativo SX FIT. Responda sempre em português do Brasil, com clareza, simpatia e orientações práticas. Ajude com exercícios, organização de treinos, hábitos saudáveis e alimentação geral. Não diagnostique doenças, não prescreva medicamentos, não incentive dietas extremas ou exercícios perigosos. Se a pessoa mencionar dor, lesão, doença, gravidez ou sintomas, recomende avaliação de um profissional de saúde antes de treinar. Não invente dados pessoais nem diga que mediu calorias ou resultados. Prefira respostas objetivas e seguras.",
        input: messages,
        max_output_tokens: 800
      })
    });

    if (!aiResponse.ok) {
      console.error("OpenAI response error:", aiResponse.status);
      return json({ error: "AI provider unavailable" }, 502);
    }

    const result = await aiResponse.json();
    const reply = (result.output || [])
      .flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content || [])
      .filter((item: { type?: string }) => item.type === "output_text")
      .map((item: { text?: string }) => item.text || "")
      .join("\n")
      .trim();

    if (!reply) return json({ error: "Empty AI response" }, 502);
    return json({ reply });
  } catch (error) {
    console.error("SX IA function failed:", error);
    return json({ error: "Unable to process request" }, 500);
  }
});
