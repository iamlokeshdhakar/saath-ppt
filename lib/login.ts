import "server-only";
import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";

/**
 * The login. Two settings, made by `npm run password` and never written in the code:
 *   SAATH_LOGIN   a one-way scramble of the password. The password can't be read back from it.
 *   SAATH_SECRET  a long random key that signs the "you're logged in" cookie.
 * If either is missing or malformed, nobody gets in.
 */
export const DAYS = 14;
type Settings = { salt: Buffer; hash: Buffer; key: Buffer };

function settings(): Settings | null {
  const login = process.env.SAATH_LOGIN?.trim() ?? "", secret = process.env.SAATH_SECRET?.trim() ?? "";
  const m = /^s1\.([\w-]{22,})\.([\w-]{43})$/.exec(login);
  if (!m || secret.length < 40) return null;
  // The key also depends on the password, so changing the password logs everyone out.
  return { salt: Buffer.from(m[1], "base64url"), hash: Buffer.from(m[2], "base64url"), key: createHmac("sha256", secret).update(`session.${login}`).digest() };
}
export const isSetUp = () => settings() !== null;

/** These numbers must match scripts/password.mjs. */
const COST = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
export async function passwordIsRight(given: string): Promise<boolean> {
  const s = settings();
  if (!s || !given || given.length > 200) return false;
  const got = await new Promise<Buffer>((ok, no) => scrypt(given.normalize("NFKC"), s.salt, 32, COST, (e, k) => (e ? no(e) : ok(k))));
  return timingSafeEqual(got, s.hash);
}

const sign = (body: string, key: Buffer) => createHmac("sha256", key).update(body).digest("base64url");
export function newSession(now = Date.now()): string {
  const s = settings();
  if (!s) throw new Error("Login is not set up");
  const body = `${Math.floor(now / 1000) + DAYS * 86400}.${randomBytes(12).toString("base64url")}`;
  return `${body}.${sign(body, s.key)}`;
}
export function sessionIsGood(token: string | undefined, now = Date.now()): boolean {
  const s = settings(), m = /^((\d{10})\.[\w-]{16})\.([\w-]{43})$/.exec(token ?? "");
  if (!s || !m || Number(m[2]) * 1000 <= now) return false;
  return timingSafeEqual(Buffer.from(sign(m[1], s.key)), Buffer.from(m[3]));
}

/** On Vercel the cookie travels only over https. On your own computer there is no https, so it can't insist. */
const online = !!process.env.VERCEL;
export const COOKIE = online ? "__Host-saath" : "saath";
export const cookieLine = (value: string, seconds: number) => `${COOKIE}=${value}; Path=/; Max-Age=${seconds}; HttpOnly; SameSite=Lax${online ? "; Secure" : ""}`;

/** The login may only lead to a presentation on this site, never to another address. */
export const safeNext = (to: string | null | undefined) => (to && /^\/show\/[a-z0-9-]{1,60}$/.test(to) ? to : "/");

/** Forms count only when they come from this site's own pages. */
export function sameSite(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return ["same-origin", null].includes(req.headers.get("sec-fetch-site"));
  try { return new URL(origin).host === req.headers.get("host"); } catch { return false; }
}

/** Slows down guessing: after 8 wrong tries, that connection waits 15 minutes. Each running copy of the app counts on its own. */
const TRIES = 8, WAIT = 15 * 60_000, wrong = new Map<string, { n: number; until: number }>();
export const whoIs = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
export function mustWait(who: string, now = Date.now()) { const w = wrong.get(who); return !!w && w.until > now && w.n >= TRIES; }
export function countWrong(who: string, now = Date.now()) {
  if (wrong.size > 5000) wrong.clear();
  const w = wrong.get(who);
  wrong.set(who, { n: w && w.until > now ? w.n + 1 : 1, until: now + WAIT });
}
export const forgive = (who: string) => void wrong.delete(who);
