import { createRoot } from "react-dom/client";
import { Stage, type Scene } from "./Stage";

/**
 * Starts one presentation. The page's own <body> says what is around it:
 *   data-exit    where "close" leads: an address, or "parent" when another page is showing this one
 *   data-next    the presentation that can follow this one, like a school's or clinic's story and then how we work
 *   data-inside  this one is waiting inside another, and starts when that one says so
 *   data-then    the words on the button that leads on to the next one
 * The next one is fetched in the background at the start, so going on needs no internet and keeps the full screen.
 */
export function open(scenes: Scene[]) {
  const { exit, next, inside, then = "Go on" } = document.body.dataset, root = createRoot(document.getElementById("deck")!);
  const tell = (what: string) => window.parent.postMessage(`saath:${what}`, "*");
  let leaving = false, ready = false, covered = false, begun = inside === undefined, turn = 0, frame: HTMLIFrameElement | null = null;
  const leave = exit ? () => { leaving = true; if (exit === "parent") tell("close"); else window.location.assign(exit); } : undefined;
  const draw = () => begun && root.render(<Stage key={turn} scenes={scenes} asleep={covered} leave={leave} before={inside !== undefined ? () => tell("back") : undefined} onward={ready ? onward : undefined} then={then} />);
  const cover = (on: boolean) => { covered = on; if (frame) frame.style.display = on ? "block" : "none"; draw(); };
  const onward = () => { cover(true); frame?.contentWindow?.postMessage("saath:start", "*"); frame?.focus(); };

  if (inside !== undefined) {
    window.addEventListener("message", (e) => { if (e.source === window.parent && e.data === "saath:start") { begun = true; turn++; cover(false); window.focus(); } });
    tell("ready");
  }
  draw();

  // A copy kept on a laptop carries the next presentation within itself.
  const kept = document.getElementById("next")?.textContent;
  if (next || kept) window.setTimeout(() => {
    frame = document.createElement("iframe");
    frame.title = then; frame.allow = "fullscreen"; frame.className = "onward"; frame.style.display = "none";
    window.addEventListener("message", (e) => {
      if (e.source !== frame?.contentWindow) return;
      if (e.data === "saath:ready" && !ready) { ready = true; draw(); }
      if (e.data === "saath:back") { cover(false); window.focus(); }
      if (e.data === "saath:close") leave?.();
    });
    frame.src = kept ? URL.createObjectURL(new Blob([Uint8Array.from(atob(kept), (c) => c.charCodeAt(0))], { type: "text/html" })) : next!;
    document.body.append(frame);
    // the internet was away when this opened, and is back
    window.addEventListener("online", () => { if (!ready && frame && next) frame.src = next; });
  }, 1200);

  // A wrong swipe or a refresh in the middle of a meeting asks first.
  if (exit && exit !== "parent") {
    let touched = false;
    window.addEventListener("pointerdown", () => { touched = true; }); window.addEventListener("keydown", () => { touched = true; });
    window.addEventListener("beforeunload", (e) => { if (touched && !leaving) e.preventDefault(); });
  }
}
