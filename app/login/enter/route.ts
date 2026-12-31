import { cookieLine, countWrong, DAYS, forgive, isSetUp, mustWait, newSession, passwordIsRight, safeNext, sameSite, whoIs } from "../../../lib/login";

const go = (to: string, cookie?: string) => new Response(null, { status: 303, headers: { Location: to, "Cache-Control": "no-store", ...(cookie ? { "Set-Cookie": cookie } : {}) } });

export async function POST(req: Request) {
  if (!sameSite(req)) return new Response("Please use the login page.", { status: 403 });
  if (Number(req.headers.get("content-length") ?? 0) > 4000) return new Response("Too long.", { status: 413 });
  const form = await req.formData().catch(() => null);
  const to = safeNext(form?.get("to")?.toString());
  const back = (why: string) => go(`/login?why=${why}${to === "/" ? "" : `&to=${encodeURIComponent(to)}`}`);
  if (!isSetUp()) return back("setup");
  const who = whoIs(req);
  if (mustWait(who)) return back("wait");
  if (!(await passwordIsRight(form?.get("password")?.toString() ?? ""))) { countWrong(who); return back("wrong"); }
  forgive(who);
  return go(to, cookieLine(newSession(), DAYS * 86400));
}
