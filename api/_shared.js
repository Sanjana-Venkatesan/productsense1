// Shared by the functions in this folder. Files starting with _ are not public routes.
export function blocked(request) {
  if (!process.env.GROQ_API_KEY) return new Response("GROQ_API_KEY is not set", { status: 500 });
  const code = process.env.CLASS_CODE; // optional shared password
  if (code && request.headers.get("x-class-code") !== code) return new Response("Wrong class code", { status: 401 });
  return null;
}
export const groq = (path, options) =>
  fetch("https://api.groq.com/openai/v1/" + path, {
    ...options,
    headers: { ...options.headers, Authorization: "Bearer " + process.env.GROQ_API_KEY },
  });
export const relay = async (res) =>
  new Response(await res.text(), { status: res.status, headers: { "Content-Type": "application/json" } });
