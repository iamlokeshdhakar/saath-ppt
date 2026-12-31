// npm test (after npm run build): runs the real app with a throwaway password and checks the locks,
// then walks through every presentation in a pretend browser, in laptop and phone shape.
import { spawn } from "node:child_process";
import { randomBytes, scryptSync } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:net";
import { JSDOM, VirtualConsole } from "jsdom";

let bad = 0, n = 0;
const ok = (name, pass, extra = "") => { n++; if (!pass) bad++; if (!pass || process.argv.includes("all")) console.log(`${pass ? "ok  " : "FAIL"} ${name} ${pass ? "" : extra}`); };
const rest = (ms) => new Promise((r) => setTimeout(r, ms));
const decks = JSON.parse(readFileSync("generated/decks.json", "utf8")), ready = decks.filter((d) => d.ready);

// ---------- run the app
const freePort = () => new Promise((r) => { const s = createServer().listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => r(p)); }); });
const password = randomBytes(12).toString("base64url"), salt = randomBytes(16);
const loginFor = (pw) => `s1.${salt.toString("base64url")}.${scryptSync(pw, salt, 32, { N: 2 ** 15, r: 8, p: 3, maxmem: 2 ** 26 }).toString("base64url")}`;
const secret = randomBytes(48).toString("base64url");
async function run(env) {
  const port = await freePort();
  const app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port), "-H", "127.0.0.1"], { env: { ...process.env, SAATH_LOGIN: "", SAATH_SECRET: "", VERCEL: "", ...env }, stdio: "pipe" });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) { try { await fetch(`${base}/robots.txt`); break; } catch { await rest(100); } }
  let ip = 0;
  const get = (path, { cookie, page = true, ...o } = {}) => fetch(base + path, { redirect: "manual", ...o, headers: { accept: page ? "text/html" : "*/*", ...(cookie ? { cookie } : {}), ...o.headers } });
  const login = (pw, { to = "", origin = base, from = `10.0.0.${++ip}` } = {}) => get("/login/enter", { method: "POST", body: new URLSearchParams({ password: pw, to }), headers: { ...(origin ? { origin } : {}), "x-forwarded-for": from } });
  return { base, get, login, stop: () => app.kill() };
}
/** &amp; and the like, back to what a person reads */
const plain = (html) => html.replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");
const goes = (r) => (r.headers.get("location") ?? "").replace(/^https?:\/\/[^/]+/, "");

const [a, unset, moved, online] = await Promise.all([run({ SAATH_LOGIN: loginFor(password), SAATH_SECRET: secret }), run({}), run({ SAATH_LOGIN: loginFor("another password"), SAATH_SECRET: secret }), run({ SAATH_LOGIN: loginFor(password), SAATH_SECRET: secret, VERCEL: "1" })]);
try {
  const first = ready[0].slug, show = `/show/${first}`;
  // words that only someone logged in may see
  const secrets = [...new Set([...decks.flatMap((d) => [d.name, d.notes, d.place]), ...ready.map((d) => /<script>(.{200})/s.exec(d.html)[1])])].filter((s) => s?.length > 5);
  const leaks = (text) => secrets.filter((s) => text.includes(s));

  // ---------- logged out
  let r = await a.get("/"); ok("logged out: the list sends you to the login", r.status === 307 && goes(r) === "/login", `${r.status} ${goes(r)}`);
  r = await a.get(show); ok("logged out: a presentation sends you to the login", r.status === 307 && goes(r) === `/login?to=${encodeURIComponent(show)}`, goes(r)); ok("logged out: with nothing of it inside", !leaks(await r.text()).length);
  for (const path of [show, `${show}?copy`, "/show/nothing", "/covers.css", "/generated/decks.json", `/presentations/${first}/scenes/index.ts`, "/anything.js", "/?_rsc=1", "//show/x", `/show//${first}`, `/SHOW/${first}`, `/show/${first}/`, `/login/../show/${first}`, `/login/%2e%2e/show/${first}`, `/_next/static/../../show/${first}`, `/_next/static/%2e%2e/%2e%2e/show/${first}`, "/_next/data/x/index.json", "/_next/image?url=%2Ficon.svg&w=64&q=75"]) {
    for (const o of [{ page: false }, { page: false, headers: { rsc: "1", "next-router-prefetch": "1" } }, { page: false, headers: { "x-middleware-subrequest": "proxy:proxy:proxy:proxy:proxy" } }]) {
      const q = await a.get(path, o), text = await q.text(); ok(`logged out: ${path} gives nothing away`, q.status !== 200 && !leaks(text).length, `${q.status}`);
    }
  }
  const loginPage = await (await a.get("/login")).text();
  ok("login page names no school", loginPage.includes('type="password"') && !leaks(loginPage).length);
  const walk = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => `${f.parentPath}/${f.name}`);
  const open = walk(".next/static"); ok("no file open to strangers holds a school or a presentation", open.length > 0 && open.every((f) => !leaks(readFileSync(f, "utf8")).length), open.filter((f) => leaks(readFileSync(f, "utf8")).length).join());

  // ---------- wrong password
  r = await a.login("not the password"); ok("wrong password: sent back, no cookie", goes(r) === "/login?why=wrong" && !r.headers.get("set-cookie"), goes(r));
  ok("wrong password: the page says so", (await (await a.get("/login?why=wrong")).text()).includes("That password isn’t right"));
  r = await a.login(""); ok("empty password refused", goes(r) === "/login?why=wrong");
  r = await a.login("x".repeat(3000)); ok("very long password refused", goes(r) === "/login?why=wrong");
  r = await a.login(password, { origin: "https://somewhere.example" }); ok("a form on another site is refused", r.status === 403);
  for (let i = 0; i < 8; i++) await a.login("guess", { from: "10.9.9.9" });
  r = await a.login(password, { from: "10.9.9.9" }); ok("after 8 wrong tries, even the right one waits", goes(r) === "/login?why=wait", goes(r));
  r = await a.login(password, { from: "10.9.9.8" }); ok("others can still log in", goes(r) === "/");

  // ---------- logged in
  r = await a.login(password, { to: show }); const set = r.headers.get("set-cookie") ?? "", cookie = set.split(";")[0];
  ok("right password: opens what you asked for", r.status === 303 && goes(r) === show, goes(r)); ok("cookie can't be read by a page", /HttpOnly/.test(set) && /SameSite=Lax/.test(set));
  for (const to of ["https://evil.example", "//evil.example", "/\\evil.example", "/show/../x"]) ok(`login never leads to ${to}`, goes(await a.login(password, { to })) === "/");
  r = await a.get("/", { cookie }); const lists = { school: plain(await r.text()), clinic: plain(await (await a.get("/?show=clinics", { cookie })).text()) };
  const on = (d) => (d.kind === "how" ? [lists.school, lists.clinic] : [lists[d.kind]]), off = (d) => (d.kind === "how" ? [] : [lists[d.kind === "school" ? "clinic" : "school"]]);
  ok("every school and clinic is on its own list", r.status === 200 && decks.every((d) => on(d).every((l) => l.includes(d.name)) && off(d).every((l) => !l.includes(d.name) && !(d.notes && l.includes(d.notes))))); ok("the list isn't kept by the browser", /no-store/.test(r.headers.get("cache-control")), r.headers.get("cache-control"));
  for (const kind of ["school", "clinic"]) { const at = /\/covers\.css\?[^"]+/.exec(lists[kind])[0], css = await (await a.get(at, { cookie })).text(); ok(`the ${kind} covers' lettering loads`, ready.filter((d) => d.kind === kind).every((d) => d.faces.every((f) => css.includes(f)))); }
  for (const d of decks) ok(`${d.name}: ${d.ready ? "opens in one click" : "shows as being drawn"}`, on(d).every((l) => l.includes(`href="/show/${d.slug}"`) === d.ready && (d.ready || l.includes("Being drawn"))));
  for (const d of ready) {
    r = await a.get(`/show/${d.slug}`, { cookie }); const html = await r.text();
    ok(`${d.name}: presentation opens`, r.status === 200 && html === d.html && r.headers.get("content-security-policy") === d.csp && /no-store/.test(r.headers.get("cache-control")));
    ok(`${d.name}: asks for nothing else`, !/(src|href)="(?!data:)/.test(html.replace(/<script>.*<\/script>/s, "")) && !/url\((?!data:|#|["'`]?#|["'`]?data:)[^)$]/.test(html.replace(/<script>.*<\/script>/s, "")));
    ok(`${d.name}: private notes aren't in it`, !d.notes || !html.includes(d.notes));
    r = await a.get(`/show/${d.slug}?copy`, { cookie }); const kept = await r.text(); ok(`${d.name}: copy downloads`, /attachment/.test(r.headers.get("content-disposition")) && !kept.includes("data-exit="));
    // a copy holds the next one, which may hold one more
    let inner = kept, at = d; while (at.next) { const packed = /id="next">([^<]+)</.exec(inner)?.[1] ?? ""; inner = Buffer.from(packed, "base64").toString(); const from = at; at = ready.find((x) => x.slug === at.next); ok(`${d.name}: the copy carries ${at.name} after ${from.name}`, inner.includes(`<title>Saath: ${at.name}</title>`) && /<body data-inside=""/.test(inner)); }
    ok(`${d.name}: the copy ends there`, !inner.includes('id="next">') && !/data-(next|exit)="/.test(kept + inner));
    r = await a.get(`/show/${d.slug}?inside`, { cookie }); ok(`${d.name}: only "how we work" can wait inside another`, (await r.text()).includes('data-inside=""') === (d.kind === "how") && /frame-ancestors 'self'/.test(r.headers.get("content-security-policy")) === (d.kind === "how"));
  }
  ok("a school that isn't ready opens nothing", (await Promise.all(decks.filter((d) => !d.ready).map((d) => a.get(`/show/${d.slug}`, { cookie })))).every((q) => q.status === 404));
  r = await a.get("/login", { cookie }); ok("login page skips ahead when you're in", r.status === 307 && goes(r) === "/");

  // ---------- made-up and old cookies
  const [name, token] = cookie.split("="), [exp, id, sig] = token.split(".");
  for (const [what, t] of [["later date", `${+exp + 9999}.${id}.${sig}`], ["no signature", `${exp}.${id}.`], ["changed signature", `${exp}.${id}.${sig.slice(0, -2)}AA`], ["nonsense", "yes"]]) ok(`made-up cookie (${what}) refused`, (await a.get(show, { cookie: `${name}=${t}`, page: false })).status === 401);
  ok("changing the password logs everyone out", (await moved.get(show, { cookie, page: false })).status === 401);

  // ---------- log out
  ok("another site can't log you out", (await a.get("/logout", { method: "POST", cookie, headers: { origin: "https://somewhere.example" } })).status === 403);
  r = await a.get("/logout", { method: "POST", cookie, headers: { origin: a.base } }); ok("log out clears the cookie", goes(r) === "/login" && /^saath=; .*Max-Age=0/.test(r.headers.get("set-cookie")), r.headers.get("set-cookie"));

  // ---------- settings missing, and settings as on Vercel
  ok("no password set: nobody gets in", goes(await unset.login("")) === "/login?why=setup" && (await unset.get(show, { cookie, page: false })).status === 401 && (await (await unset.get("/login")).text()).includes("isn’t set up yet"));
  const live = (await online.login(password)).headers.get("set-cookie") ?? ""; ok("on Vercel the cookie needs https", live.startsWith("__Host-saath=") && /; Secure/.test(live));
} finally { for (const x of [a, unset, moved, online]) x.stop(); }

// ---------- walk through each presentation
async function open(d, { w, h, exit = "/", inside }) {
  const errors = [], vc = new VirtualConsole(); vc.on("jsdomError", (e) => { if (!/navigation/i.test(e.message)) errors.push(e.message); }); vc.on("error", (...x) => errors.push(x.join(" ")));
  const [, js] = /<script>(.*)<\/script>/s.exec(d.html);
  const dom = new JSDOM(d.html.replace(/<script>.*<\/script>/s, "").replace(/data-exit="[^"]*"/, `${exit ? `data-exit="${exit}"` : ""}${inside ? ' data-inside=""' : ""}`), { runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: vc, url: "https://example.test/show/x" });
  const win = dom.window; let asked = 0; win.fetch = () => { asked++; return Promise.reject(new Error("no internet")); };
  win.focus = () => {}; win.innerWidth = w; win.innerHeight = h; win.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  win.eval(js.replaceAll("<\\/script", "</script"));
  for (let i = 0; i < (inside ? 5 : 100) && !win.document.querySelector(".stage.ready"); i++) await rest(30);
  const doc = win.document, line = () => doc.querySelector("h1").textContent;
  const press = async (key) => { (doc.activeElement ?? doc.body).dispatchEvent(new win.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })); await rest(20); };
  const hear = async (what, source) => { win.dispatchEvent(new win.MessageEvent("message", { data: `saath:${what}`, source })); await rest(40); };
  return { win, doc, line, press, hear, errors, asked: () => asked };
}
await Promise.all(ready.flatMap((d) => [["laptop", 1440, 780], ["phone", 390, 760]].map(async ([shape, w, h]) => {
  const p = await open(d, { w, h }), say = `${d.name}, ${shape}`; let steps = 1;
  const next = () => p.doc.querySelector('[aria-label="Next"]');
  const shapes = () => p.doc.querySelectorAll(".layer svg :is(path, circle, rect, ellipse)").length; let thinnest = Infinity;
  ok(`${say}: right shape`, p.doc.querySelector(".layer svg").getAttribute("viewBox") === (shape === "phone" ? "0 0 900 1700" : "0 0 1600 900"));
  for (; steps < 400 && !next().disabled; steps++) { await p.press("ArrowRight"); const s = p.doc.querySelector(".dot[aria-current]"); if (s !== p.was) { p.was = s; await rest(60); } thinnest = Math.min(thinnest, shapes()); }
  ok(`${say}: every step draws something`, thinnest > 1, String(thinnest));
  ok(`${say}: right arrow reaches the last of ${d.scenes} scenes`, next().disabled && p.doc.querySelectorAll(".dot").length === d.scenes);
  if (d.next) {
    const waitFor = async (f) => { for (let i = 0; i < 100 && !f(); i++) await rest(30); return f(); };
    const frame = await waitFor(() => p.doc.querySelector("iframe.onward")), then = () => p.doc.querySelector(".then");
    ok(`${say}: what follows waits out of sight`, frame?.getAttribute("src") === `/show/${d.next}?inside` && frame.style.display === "none" && !then());
    await p.hear("ready", p.win); ok(`${say}: only the waiting page can say it is ready`, !then());
    await p.hear("ready", frame.contentWindow); ok(`${say}: the last scene offers what follows`, await waitFor(() => !!then()) && then().textContent === ready.find((x) => x.slug === d.next).button);
    await rest(1300); await p.press("ArrowRight"); ok(`${say}: right arrow goes on to it`, await waitFor(() => frame.style.display === "block"));
    await p.hear("back", frame.contentWindow); ok(`${say}: and back again`, await waitFor(() => frame.style.display === "none" && !!then()));
  }
  if (d.kind === "how" && shape === "laptop") {
    const q = await open(d, { w, h, exit: "parent", inside: true }); ok(`${d.name}: waits until the story ends`, !q.doc.querySelector(".stage"));
    await q.hear("start", q.win); for (let i = 0; i < 100 && !q.doc.querySelector(".stage.ready"); i++) await rest(30); ok(`${d.name}: then starts at the first scene`, q.doc.querySelector(".dot")?.hasAttribute("aria-current")); await q.press("ArrowRight"); ok(`${d.name}: and moves`, q.errors.length === 0); q.win.close();
  }
  await p.press("Home"); const at = p.line();
  const warn = new p.win.Event("beforeunload", { cancelable: true }); p.win.dispatchEvent(warn); ok(`${say}: an accidental refresh asks first`, warn.defaultPrevented);
  p.doc.querySelector('[aria-label="Close the presentation"]').click(); await rest(30);
  ok(`${say}: closing asks first`, p.doc.querySelector("[role=dialog]")?.textContent.includes("Your full list") && p.doc.activeElement.textContent === "Stay here");
  await p.press("ArrowRight"); ok(`${say}: nothing moves behind the question`, p.line() === at);
  await p.press("Escape"); ok(`${say}: Escape stays`, !p.doc.querySelector("[role=dialog]")); await p.press("ArrowRight"); ok(`${say}: and carries on`, p.line() !== at);
  if (shape === "laptop") ok(`${d.name}: closing leads to the right list, and the story to the right "how we work"`, d.html.includes(`<body data-exit="${d.kind === "clinic" ? "/?show=clinics" : "/"}"`) && (d.kind === "how" || !d.next || d.next === (d.kind === "clinic" ? "how-healthcare" : "how-education")));
  ok(`${say}: needs no internet`, p.asked() === 0); ok(`${say}: no errors`, !p.errors.length, p.errors.join(" | ").slice(0, 300)); p.win.close();
  if (shape === "laptop") { const c = await open(d, { w, h, exit: "" }); ok(`${d.name}: the copy has no way to the list`, !c.doc.querySelector(".leave")); c.win.close(); }
})));
console.log(bad ? `\n${bad} of ${n} checks failed` : `All ${n} checks passed.`);
process.exit(bad ? 1 : 0);
