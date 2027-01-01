import { triviaRound } from "@/lib/store";

export async function GET(request: Request) {
  const theme = new URL(request.url).searchParams.get("theme");
  if (!theme) return Response.json({ error: "Add a theme, like ?theme=Classics" }, { status: 400 });
  const round = await triviaRound(theme);
  return round ? Response.json(round) : Response.json({ error: "No such theme" }, { status: 404 });
}
