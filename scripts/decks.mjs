// Turns every folder in presentations/ into one complete, private page in generated/decks.json.
// The folder's name becomes its address: presentations/hema opens at /show/hema.
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const FAMILY = { "plus-jakarta-sans": "Plus Jakarta Sans", "baloo-chettan-2": "Baloo Chettan 2", "instrument-serif": "Instrument Serif" };
const KIND = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml" };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const hash = (s) => `'sha256-${createHash("sha256").update(s).digest("base64")}'`;
const stop = (why) => { throw new Error(`\n\n  ${why}\n`); };
const files = (dir) => (existsSync(dir) ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name)) : []);

/** "lobster 400" -> the lettering itself, written into the page. */
function lettering(list, slug, only) {
  return list.flatMap((line) => {
    const [pkg, ...weights] = line.split(" "), family = FAMILY[pkg] ?? pkg.replace(/(^|-)(\w)/g, (_, a, b) => (a ? " " : "") + b.toUpperCase());
    if (only && !only.includes(family)) return [];
    return weights.map((w) => {
      const file = `node_modules/@fontsource/${pkg}/files/${pkg}-latin-${w}-normal.woff2`;
      if (!existsSync(file)) stop(`presentations/${slug}/school.json asks for the font "${pkg} ${w}", which isn't installed. Try: npm install @fontsource/${pkg}`);
      return `@font-face{font-family:"${family}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${readFileSync(file).toString("base64")}) format("woff2")}`;
    });
  });
}

async function make(slug) {
  const dir = `presentations/${slug}`;
  if (!/^[a-z0-9-]{1,60}$/.test(slug)) stop(`The folder "${dir}" needs a name in small letters, numbers and hyphens only.`);
  if (!existsSync(`${dir}/school.json`)) stop(`${dir} has no school.json. Copy one from presentations/hema, for a clinic too, and change the words.`);
  const { name, place = "", notes = "", added = "", fonts = [], kind = "school", order = 99, button = "How we would work with you", next = kind === "how" ? "" : kind === "clinic" ? "how-healthcare" : "how-education" } = JSON.parse(readFileSync(`${dir}/school.json`, "utf8"));
  if (!name) stop(`${dir}/school.json needs a "name".`);
  if (notes && !notes.startsWith("https://")) stop(`"notes" in ${dir}/school.json must be a link that starts with https://`);
  if (!["school", "clinic", "how"].includes(kind)) stop(`"kind" in ${dir}/school.json can only be "school", "clinic" or "how".`);
  const about = { slug, kind, order, next, button, name, place, notes, added, ready: existsSync(`${dir}/scenes/index.ts`) || existsSync(`${dir}/scenes/index.tsx`), scenes: 0, cover: "", faces: [], html: "", csp: "" };
  if (!about.ready) return about;

  const bundle = async (contents, more) => (await build({ bundle: true, write: false, jsx: "automatic", logLevel: "error", define: { "process.env.NODE_ENV": '"production"' }, stdin: { contents, resolveDir: process.cwd(), loader: "tsx" }, ...more })).outputFiles[0].text;

  // the opening scene, finished and still, is the picture on the dashboard
  mkdirSync("generated/tmp", { recursive: true });
  const temp = `generated/tmp/${slug}-${process.pid}-${Date.now()}.mjs`;
  writeFileSync(temp, await bundle(`
    import { renderToStaticMarkup } from "react-dom/server"; import { scenes } from "./${dir}/scenes";
    const s = scenes[0];
    export const count = scenes.length, ids = scenes.map((q) => q.id), empty = scenes.filter((q) => !q.steps?.length).map((q) => q.id);
    export const cover = renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill={s.bg} />{s.draw({ t: 900, b: 0, bt: 900, tall: false })}</svg>);`,
    { platform: "node", format: "esm", banner: { js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);' } }));
  const seen = await import(pathToFileURL(temp).href);
  if (!seen.count) stop(`${dir}/scenes/index.ts has no scenes.`);
  if (new Set(seen.ids).size !== seen.count) stop(`Two scenes in ${dir} share the same id.`);
  if (seen.empty.length) stop(`These scenes in ${dir} have no steps: ${seen.empty.join(", ")}`);
  about.scenes = seen.count;
  // the dashboard has Plus Jakarta Sans already; any other lettering in the cover goes along with it
  about.faces = lettering(fonts, slug, [...seen.cover.matchAll(/font-family="([^",]+)/g)].map((m) => m[1]).filter((f) => f !== "Plus Jakarta Sans"));
  // two covers on one page must not share names for their parts
  about.cover = seen.cover.replace(/ id="([^"]+)"/g, ` id="${slug}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${slug}-$1)`).replace(/href="#([^"]+)"/g, `href="#${slug}-$1"`);

  let js = await bundle(`import { open } from "./stage/open"; import { scenes } from "./${dir}/scenes"; open(scenes);`, { minify: true, platform: "browser", format: "iife", charset: "utf8" });
  // pictures in the school's public folder travel inside the page too
  for (const f of files(`${dir}/public`)) {
    const kind = KIND[f.split(".").pop().toLowerCase()], path = relative(`${dir}/public`, f).replaceAll("\\", "/");
    if (kind) js = js.replace(new RegExp(`(["'\`])/?${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\1`, "g"), () => `"data:${kind};base64,${readFileSync(f).toString("base64")}"`);
  }
  js = js.replaceAll("</script", "<\\/script").replaceAll("<!--", "<\\!--");
  const css = `${lettering(fonts, slug).join("\n")}\n${readFileSync("stage/stage.css", "utf8")}`;
  about.csp = `default-src 'none'; script-src ${hash(js)}; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data:; base-uri 'none'; form-action 'none'; frame-src 'self'; frame-ancestors ${kind === "how" ? "'self'" : "'none'"}`;
  about.html = `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<title>${kind === "how" ? "Saath: " : "Saath for "}${esc(name)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0f3b3b">
<style>
${css}</style>
</head>
<body data-exit="${kind === "clinic" ? "/?show=clinics" : "/"}">
<div id="deck"></div>
<noscript>This presentation needs JavaScript.</noscript>
<script>${js}</script>
</body>
</html>
`;
  return about;
}

export async function makeAll() {
  const all = await Promise.all(readdirSync("presentations", { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => make(d.name)));
  // a story leads on only to a presentation that is there
  for (const s of all) {
    const to = all.find((x) => x.slug === s.next);
    if (s.next && !to) stop(`"next" in presentations/${s.slug}/school.json names "${s.next}", which isn't a folder in presentations.`);
    s.next = to?.ready ? to.slug : "";
    if (s.next) s.html = s.html.replace(/<body data-exit="[^"]*"/, (b) => `${b} data-next="/show/${s.next}?inside" data-then="${esc(to.button)}"`);
  }
  // ready ones first, then any with an "order", then the newest, then by name
  all.sort((a, b) => b.ready - a.ready || a.order - b.order || b.added.localeCompare(a.added) || a.name.localeCompare(b.name));
  mkdirSync("generated", { recursive: true });
  writeFileSync("generated/decks.json", JSON.stringify(all));
  rmSync("generated/tmp", { recursive: true, force: true });
  for (const s of all) console.log(s.ready ? `  ${s.name}: ${s.scenes} scenes, ${Math.round(s.html.length / 1024)} KB, at /show/${s.slug}` : `  ${s.name}: no scenes yet, listed under "Being drawn"`);
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) await makeAll();
