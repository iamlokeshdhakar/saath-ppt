import { Hills, Lamp, SaathLogo, Stars } from "./art";

const WHY: Record<string, string> = {
  wrong: "That password isn’t right. Try again.",
  wait: "Too many tries. Wait 15 minutes, then try again.",
  setup: "The login isn’t set up yet. The password has to be added to the site’s settings first.",
};
/** The login page. The lamp comes on as you type. */
export function Door({ why, to }: { why?: string; to: string }) {
  const says = why ? WHY[why] : undefined;
  return (
    <main className="door">
      <Stars /><Hills colours={["#114548", "#0d3435", "#0a2829"]} />
      <form action="/login/enter" method="post">
        <Lamp />
        <div className="paper">
          <SaathLogo width={118} />
          <h1>Presentations</h1>
          <input type="hidden" name="to" value={to} />
          <input className="unseen" type="text" name="username" autoComplete="username" defaultValue="Saath" tabIndex={-1} aria-hidden="true" readOnly />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus maxLength={200} placeholder=" " aria-invalid={says ? true : undefined} aria-describedby={says ? "why" : undefined} />
          {says && <p id="why" role="alert">{says}</p>}
          <button>Log in</button>
        </div>
      </form>
    </main>
  );
}
