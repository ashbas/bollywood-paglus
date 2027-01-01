import { plotRound } from "@/lib/store";

export const dynamic = "force-dynamic"; // a new random round every time
export const GET = async () => Response.json(await plotRound());
