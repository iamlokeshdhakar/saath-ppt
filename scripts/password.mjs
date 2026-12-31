// npm run password: asks for the team's password twice, hidden, and saves a one-way scramble of it in .env.local.
// The password itself is never written anywhere. Run it again to change the password.
import { randomBytes, scryptSync } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";

const file = ".env.local", quiet = process.stdin.isTTY;
const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: quiet });
const lines = rl[Symbol.asyncIterator]();
if (quiet) { const say = rl._writeToOutput; rl._writeToOutput = (s) => { if (s.includes("\n") || s.includes("\r\n")) say.call(rl, "\n"); }; }
const ask = async (q) => { process.stdout.write(q); return ((await lines.next()).value ?? "").normalize("NFKC"); };

console.log("\nChoose one password for the Saath team. Use at least 12 characters: three or four unrelated words work well.\nNothing shows while you type.\n");
const one = await ask("Password: ");
if (one.length < 12 || one.length > 200) { console.log("\nThat's too short. Please use at least 12 characters. Nothing was changed."); process.exit(1); }
if (new Set(one).size < 5) { console.log("\nThat's too easy to guess. Nothing was changed."); process.exit(1); }
const two = await ask("The same again: ");
rl.close();
if (one !== two) { console.log("\nThose two don't match. Nothing was changed. Run it again."); process.exit(1); }

const salt = randomBytes(16);
const hash = scryptSync(one, salt, 32, { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }); // must match lib/login.ts
const made = { SAATH_LOGIN: `s1.${salt.toString("base64url")}.${hash.toString("base64url")}`, SAATH_SECRET: randomBytes(48).toString("base64url") };
const kept = existsSync(file) ? readFileSync(file, "utf8").split(/\r?\n/).filter((l) => l.trim() && !/^SAATH_(LOGIN|SECRET)=/.test(l)) : [];
writeFileSync(file, [...kept, ...Object.entries(made).map(([k, v]) => `${k}=${v}`), ""].join("\n"), { mode: 0o600 });
console.log(`
Done. Your login works on this computer now: npm run build, then npm start.

For the website, open the file ${file} in this folder. It holds two lines.
Copy both into Vercel, under your project's Environment Variables, with the type Secret.
Then redeploy. Don't share that file or put it on GitHub (it is already kept out).
`);
