// npm run dev: remakes the presentations whenever you save a change, and runs the site at http://localhost:3000
import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { makeAll } from "./decks.mjs";
await makeAll();
let id;
for (const dir of ["presentations", "stage"]) watch(dir, { recursive: true }, () => { clearTimeout(id); id = setTimeout(() => makeAll().then(() => console.log("Presentations remade. Refresh the page."), (e) => console.error(e.message)), 250); });
const next = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", ...process.argv.slice(2)], { stdio: "inherit" });
next.on("exit", (code) => process.exit(code ?? 0));
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => next.kill(s));
