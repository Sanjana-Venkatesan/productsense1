import { blocked, groq, relay } from "./_shared.js";

export async function POST(request) {
  const no = blocked(request);
  if (no) return no;
  const clip = (await request.formData()).get("file");
  if (!clip || clip.size > 4_000_000) return new Response("Recording missing or too large", { status: 400 });
  const form = new FormData();
  form.append("file", clip, clip.name);
  form.append("model", "whisper-large-v3-turbo");
  form.append("language", "en");
  return relay(await groq("audio/transcriptions", { method: "POST", headers: {}, body: form }));
}
