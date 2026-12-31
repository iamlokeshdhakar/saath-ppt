import { cookieLine, sameSite } from "../../lib/login";

export async function POST(req: Request) {
  if (!sameSite(req)) return new Response("Please use the button on the page.", { status: 403 });
  // also clears this site's saved pages, so the Back button can't show them
  return new Response(null, { status: 303, headers: { Location: "/login", "Set-Cookie": cookieLine("", 0), "Clear-Site-Data": '"cache"', "Cache-Control": "no-store" } });
}
