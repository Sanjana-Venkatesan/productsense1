export function GET() {
  return Response.json({ ai: Boolean(process.env.GROQ_API_KEY) });
}
