import type { School } from "../lib/decks";
import { Hills, Lamp, SaathLogo, Sketch } from "./art";

type Card = Pick<School, "slug" | "kind" | "name" | "place" | "order" | "notes" | "ready" | "scenes" | "cover">;
const Open = () => <span className="open">Open<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.2v11.6L13.6 8Z" fill="currentColor" /></svg></span>;
/** The list: how we work, then the stories, schools or clinics at a time. Nothing private about anyone shows until "Private notes" is opened. */
export function Desk({ all, show }: { all: Card[]; show: "school" | "clinic" }) {
  const schools = all.filter((s) => s.kind === show), how = all.filter((s) => s.kind === "how").sort((a, b) => a.order - b.order);
  const noted = all.filter((s) => s.ready && (s.kind === show || s.kind === "how"));
  const ready = schools.filter((s) => s.ready), later = schools.filter((s) => !s.ready);
  return (
    <div className="desk">
      <header>
        <div className="wide">
          <div className="top"><SaathLogo light /><form action="/logout" method="post"><button className="quiet">Log out</button></form></div>
          <h1>Who are you meeting?</h1>
        </div>
        <Lamp />
        <Hills colours={["#114f4a", "#3f8378", "#dfece6"]} />
      </header>
      <main className="wide">
        {how.length > 0 && (
          <section>
            <h2>How we work</h2>
            <ul className={how.length > 2 ? "how three" : "how"}>
              {how.map((s) => {
                const inner = (
                  <>
                    {s.ready ? <span className="cover" dangerouslySetInnerHTML={{ __html: s.cover }} aria-hidden="true" /> : <span className="cover"><Sketch clinic={s.slug.includes("health")} /></span>}
                    <span className="say">
                      <span className="label"><strong>{s.name}</strong><span>{s.place}</span></span>
                      {s.ready ? <Open /> : <span className="soon">Being drawn</span>}
                    </span>
                  </>
                );
                return <li key={s.slug}>{s.ready ? <a className="card" href={`/show/${s.slug}`}>{inner}</a> : <div className="card">{inner}</div>}</li>;
              })}
            </ul>
          </section>
        )}
        <nav className="tabs" aria-label="Whose story">
          <a href="/" aria-current={show === "school" ? "page" : undefined}>Schools</a>
          <a href="/?show=clinics" aria-current={show === "clinic" ? "page" : undefined}>Clinics</a>
        </nav>
        <ul className={ready.length > 3 ? "schools many" : "schools"}>
          {ready.map((s) => (
            <li key={s.slug}>
              <a className="card" href={`/show/${s.slug}`}>
                <span className="cover" dangerouslySetInnerHTML={{ __html: s.cover }} aria-hidden="true" />
                <span className="foot">
                  <span className="label"><strong>{s.name}</strong><span>{s.place}</span></span>
                  <Open />
                </span>
              </a>
            </li>
          ))}
          {later.length > 0 && (
            <li className="wait">
              <div className="card later">
                <span className="cover"><Sketch clinic={show === "clinic"} /></span>
                <div>
                  <h3>Being drawn</h3>
                  <ul>{later.map((s) => <li key={s.slug}>{s.name}</li>)}</ul>
                </div>
              </div>
            </li>
          )}
        </ul>
        {noted.length > 0 && (
          <details className="private">
            <summary>Private notes, for Saath only</summary>
            <p>Open these on your own phone, never on the screen they see.</p>
            <ul>
              {noted.map((s) => (
                <li key={s.slug}>
                  <strong>{s.kind === "how" ? `How we work: ${s.name}` : s.name}</strong>
                  {s.notes && <a href={s.notes} target="_blank" rel="noreferrer">What to say</a>}
                  <a href={`/show/${s.slug}?copy`} download>Copy for a place with no internet</a>
                </li>
              ))}
            </ul>
          </details>
        )}
      </main>
    </div>
  );
}
