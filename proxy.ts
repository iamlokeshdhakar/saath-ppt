import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, sessionIsGood } from "./lib/login";

/**
 * The front door. It runs before every address, and lets a stranger see only the login page and what draws it.
 * The dashboard and each presentation check the login again themselves, so this is never the only lock.
 */
const OPEN = [/^\/login(\/enter)?$/, /^\/_next\/static\//, /^\/icon\.svg$/, /^\/robots\.txt$/];

export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (OPEN.some((p) => p.test(path)) || sessionIsGood(req.cookies.get(COOKIE)?.value)) return NextResponse.next();
  const wantsPage = req.method === "GET" && (req.headers.get("accept") ?? "").includes("text/html");
  if (!wantsPage) return new NextResponse("Please log in.", { status: 401, headers: { "Cache-Control": "no-store" } });
  const to = req.nextUrl.clone();
  to.pathname = "/login"; to.search = "";
  if (/^\/show\/[a-z0-9-]+$/.test(path)) to.searchParams.set("to", path);
  return NextResponse.redirect(to, { status: 307, headers: { "Cache-Control": "no-store" } });
}
