import "server-only";
import { createHash } from "node:crypto";
import made from "../generated/decks.json";

/** Written by scripts/decks.mjs from the presentations folder. It stays on the server: no page may import it into the browser. */
export type School = {
  slug: string; kind: "school" | "clinic" | "how"; name: string; place: string; notes: string; added: string; order: number; ready: boolean;
  /** Everything below is empty until the school has scenes. */
  scenes: number; cover: string; faces: string[]; html: string; csp: string;
  /** The presentation that a school's or clinic's story can lead on to, if it is ready. */
  next: string;
};
export const schools = made as School[];
export type Show = "school" | "clinic";
/** One set of lettering for the covers on one list, and an address that changes when it does. */
export const lettering = (show: Show) => [...new Set(schools.filter((s) => s.kind === show || s.kind === "how").flatMap((s) => s.faces))].join("\n");
export const letteringAt = (show: Show) => `/covers.css?show=${show}s&v=${createHash("sha256").update(lettering(show)).digest("hex").slice(0, 10)}`;
export const school = (slug: string) => schools.find((s) => s.slug === slug);
