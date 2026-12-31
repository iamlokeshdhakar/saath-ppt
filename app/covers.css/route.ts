import { cookies } from "next/headers";
import { lettering } from "../../lib/decks";
import { COOKIE, sessionIsGood } from "../../lib/login";

/** The lettering that the covers on the list use. Kept by the browser, so the list itself stays light on a phone. */
export async function GET(req: Request) {
  if (!sessionIsGood((await cookies()).get(COOKIE)?.value)) return new Response("Please log in.", { status: 401, headers: { "Cache-Control": "no-store" } });
  return new Response(lettering(new URL(req.url).searchParams.get("show") === "clinics" ? "clinic" : "school"), { headers: { "Content-Type": "text/css; charset=utf-8", "Cache-Control": "private, max-age=604800" } });
}
