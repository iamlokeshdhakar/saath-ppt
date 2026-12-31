import { cookies } from "next/headers";
import { school, type School } from "../../../lib/decks";
import { COOKIE, sessionIsGood } from "../../../lib/login";

/**
 * One presentation, sent as one complete page: drawings, movement and lettering are all inside it.
 * So there is no second file to find without logging in, and once it has opened it needs no internet.
 * ?copy gives the same page as a file to keep on a laptop, with the one that follows it packed in.
 * ?inside is for "how we work" when it waits behind a school's or clinic's story.
 */
export async function GET(req: Request, { params }: { params: Promise<{ school: string }> }) {
  if (!sessionIsGood((await cookies()).get(COOKIE)?.value)) return new Response("Please log in.", { status: 401, headers: { "Cache-Control": "no-store" } });
  const s = school((await params).school);
  if (!s?.ready) return new Response("There is no presentation here yet.", { status: 404 });
  const ask = new URL(req.url).searchParams, copy = ask.has("copy"), inside = (html: string) => html.replace(/ data-exit="[^"]*"/, ' data-exit="parent" data-inside=""');
  const keep = (one: School, waiting = false): string => {
    const next = school(one.next);
    return one.html.replace(/ data-exit="[^"]*"/, waiting ? ' data-inside=""' : "").replace(/ data-next="[^"]*"/, "")
      .replace(/<body[^>]*>/, (body) => `${body}${next ? `\n<script type="text/plain" id="next">${Buffer.from(keep(next, true)).toString("base64")}</script>` : ""}`);
  };
  return new Response(copy ? keep(s) : ask.has("inside") && s.kind === "how" ? inside(s.html) : s.html, { headers: {
    "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "Content-Security-Policy": s.csp,
    ...(copy ? { "Content-Disposition": `attachment; filename="saath-${s.kind === "how" ? "" : "for-"}${s.slug}.html"` } : {}),
  } });
}
