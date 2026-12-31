"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/** What every presentation gives: its scenes, each drawn as a function of time. See ADD-A-SCHOOL.md. */
type Now = { t: number; b: number; bt: number; tall: boolean };
export type Scene = { id: string; steps: string[]; bg: string; draw: (n: Now) => ReactNode };

type Spot = { i: number; b: number };
/** A scene we step back to is shown finished, but still moving gently. */
const DONE = 60;

function Picture({ s, at, t, bt, tall }: { s: Scene; at: Spot; t: number; bt: number; tall: boolean }) {
  return (
    <svg viewBox={tall ? "0 0 900 1700" : "0 0 1600 900"} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect x={-6000} y={-6000} width={14000} height={14000} fill={s.bg} />
      {s.draw({ t, b: at.b, bt, tall })}
    </svg>
  );
}

/**
 * Plays one presentation.
 * leave: back to the list. Without it, there is no way out on screen.
 * onward: what follows the last scene, and then: the words on its button. before: what came ahead of the first one. asleep: something else covers it.
 */
type Around = { scenes: Scene[]; leave?: () => void; onward?: () => void; then?: string; before?: () => void; asleep?: boolean };
export function Stage({ scenes, leave, onward, then, before, asleep }: Around) {
  const [at, setAt] = useState<Spot>({ i: 0, b: 0 });
  const [old, setOld] = useState<Spot | null>(null);
  const [now, setNow] = useState(0);
  const [tall, setTall] = useState(false);
  const [ready, setReady] = useState(false);
  const [calm, setCalm] = useState(false);
  const [rest, setRest] = useState(false);
  const [moved, setMoved] = useState(false);
  const [asking, setAsking] = useState(false);
  const from = useRef({ scene: 0, step: 0 });
  const here = useRef(at);
  const back = useRef(false);
  const paused = useRef(false);
  const stay = useRef<HTMLButtonElement>(null);

  const show = useCallback((next: Spot, goingBack = false) => {
    const was = here.current, s = performance.now() / 1000;
    if (next.i === was.i && next.b === was.b) return;
    back.current = goingBack;
    if (next.i !== was.i) { setOld(was); from.current = goingBack ? { scene: s - DONE, step: s - DONE } : { scene: s, step: s }; }
    else from.current = { scene: from.current.scene, step: goingBack ? s - DONE : s };
    here.current = next;
    setAt(next); setNow(s); setMoved(true);
    try { history.replaceState(null, "", `#${scenes[next.i].id}`); } catch { /* some frames don't allow it */ }
  }, []);
  const forward = useCallback(() => {
    const { i, b } = here.current;
    if (b < scenes[i].steps.length - 1) show({ i, b: b + 1 });
    else if (i < scenes.length - 1) show({ i: i + 1, b: 0 });
    // a moment on the last picture, so a hurried double tap doesn't skip it
    else if (onward && performance.now() / 1000 - from.current.step > 1.2) onward();
  }, [show, scenes, onward]);
  const backward = useCallback(() => {
    const { i, b } = here.current;
    if (b > 0) show({ i, b: b - 1 }, true);
    else if (i > 0) show({ i: i - 1, b: scenes[i - 1].steps.length - 1 }, true);
    else before?.();
  }, [show, scenes, before]);
  const ask = (yes: boolean) => { paused.current = yes; setAsking(yes); };
  useEffect(() => { if (asking) stay.current?.focus(); }, [asking]);

  // shape of the screen, less movement, and where to open
  useEffect(() => {
    const size = () => setTall(window.innerHeight > window.innerWidth * 1.1);
    const less = window.matchMedia("(prefers-reduced-motion: reduce)");
    const soften = () => setCalm(less.matches);
    const open = () => { const i = scenes.findIndex((s) => `#${s.id}` === window.location.hash); if (i >= 0 && i !== here.current.i) show({ i, b: 0 }); };
    const s = performance.now() / 1000;
    from.current = { scene: s, step: s };
    size(); soften(); open(); setNow(s); setReady(true);
    window.addEventListener("resize", size); less.addEventListener?.("change", soften); window.addEventListener("hashchange", open);
    return () => { window.removeEventListener("resize", size); less.removeEventListener?.("change", soften); window.removeEventListener("hashchange", open); };
  }, [show, scenes]);

  // the clock
  useEffect(() => {
    if (calm || asleep) return;
    let id = 0, last = 0;
    const tick = (ms: number) => {
      const s = ms / 1000, settled = s - from.current.step > 7;
      if (s - last > (settled ? 0.031 : 0.012)) { last = s; setNow(s); }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [calm, asleep]);
  useEffect(() => { if (!old) return; const id = setTimeout(() => setOld(null), 1050); return () => clearTimeout(id); }, [old, at]);

  // keys, and the bar that hides while you talk
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (paused.current) { if (e.key === "Escape") ask(false); return; }
      const onButton = (e.target as HTMLElement)?.tagName === "BUTTON";
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key) || (!onButton && [" ", "Enter"].includes(e.key))) { e.preventDefault(); forward(); }
      else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); backward(); }
      else if (e.key === "Home") show({ i: 0, b: 0 });
      else if (e.key === "End") show({ i: scenes.length - 1, b: 0 });
      else if (e.key === "f") full();
    };
    let id: ReturnType<typeof setTimeout>;
    const wake = () => { setRest(false); clearTimeout(id); id = setTimeout(() => setRest(true), 3500); };
    wake();
    window.addEventListener("keydown", key); window.addEventListener("pointermove", wake); window.addEventListener("pointerdown", wake); window.addEventListener("focusin", wake);
    return () => { clearTimeout(id); window.removeEventListener("keydown", key); window.removeEventListener("pointermove", wake); window.removeEventListener("pointerdown", wake); window.removeEventListener("focusin", wake); };
  }, [forward, backward, show, scenes]);

  // tap the right side to go on, the left edge to go back, or swipe
  const down = useRef<{ x: number; y: number } | null>(null);
  const up = (e: React.PointerEvent) => {
    const d = down.current; down.current = null;
    if (!d || paused.current || (e.target as HTMLElement).closest?.(".bar, .ask, .then")) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) return dx < 0 ? forward() : backward();
    if (Math.hypot(dx, dy) < 12) return e.clientX < window.innerWidth * 0.25 ? backward() : forward();
  };

  const t = calm ? 900 : Math.max(0, now - from.current.scene), bt = calm ? 900 : Math.max(0, now - from.current.step);
  const s = scenes[at.i], first = at.i === 0 && at.b === 0, last = at.i === scenes.length - 1 && at.b === s.steps.length - 1;
  return (
    <main className={`stage${ready ? " ready" : ""}`} style={{ background: s.bg }} onPointerDown={(e) => { if (e.button === 0) down.current = { x: e.clientX, y: e.clientY }; }} onPointerUp={up}>
      {old && !calm && <div className="layer" key={`old-${scenes[old.i].id}`}><Picture s={scenes[old.i]} at={old} t={DONE} bt={DONE} tall={tall} /></div>}
      <div className={`layer${moved ? (back.current ? " back" : " open") : ""}`} key={s.id}><Picture s={s} at={at} t={t} bt={bt} tall={tall} /></div>
      <h1 className="words" aria-live="polite">{s.steps[at.b]}</h1>
      {!moved && <p className="hint">Tap, or press the right arrow</p>}
      {asking && leave && (
        <div className="ask" role="dialog" aria-modal="true" aria-labelledby="ask-title">
          <div>
            <h2 id="ask-title">Close this presentation?</h2>
            <p>Your full list will show on this screen.</p>
            <button ref={stay} onClick={() => ask(false)}>Stay here</button>
            <button className="go" onClick={leave}>Close it</button>
          </div>
        </div>
      )}
      {last && onward && <button className="then" onClick={onward}>{then}<Arrow /></button>}
      <nav className={`bar${rest && moved ? " rest" : ""}`} aria-label="Scenes" inert={asking}>
        {leave && <button onClick={() => ask(true)} aria-label="Close the presentation" className="leave"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 4l10 10M14 4L4 14" /></svg></button>}
        <button onClick={backward} disabled={first && !before} aria-label="Back"><Arrow flip /></button>
        {scenes.map((q, i) => <button key={q.id} className="dot" aria-label={`Scene ${i + 1}: ${q.steps[0]}`} aria-current={i === at.i ? "step" : undefined} onClick={() => show({ i, b: 0 }, i < at.i)}><i /></button>)}
        <button onClick={forward} disabled={last && !onward} aria-label="Next"><Arrow /></button>
        <button onClick={full} aria-label="Full screen" className="full"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M2 6V2h4M12 2h4v4M16 12v4h-4M6 16H2v-4" /></svg></button>
      </nav>
    </main>
  );
}
const Arrow = ({ flip }: { flip?: boolean }) => <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={flip ? { transform: "scaleX(-1)" } : undefined}><path d="M4 10h12M11 5l5 5-5 5" /></svg>;
function full() {
  try { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.()?.catch(() => {}); } catch { /* not every phone has it */ }
}
