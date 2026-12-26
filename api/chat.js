import { blocked, groq, relay } from "./_shared.js";

export async function POST(request) {
  const no = blocked(request);
  if (no) return no;
  const { messages, temperature } = await request.json();
  if (!Array.isArray(messages) || JSON.stringify(messages).length > 20000) return new Response("Bad request", { status: 400 });
  // The model and reply length are fixed here, so visitors can't choose costlier ones.
  return relay(await groq("chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "openai/gpt-oss-20b", messages, temperature, reasoning_effort: "low", max_completion_tokens: 1500 }),
  }));
}
