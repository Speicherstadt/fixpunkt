import type { Footer } from "@speicherstadt/docs";
import { REPO } from "./site.ts";

export const footer: Footer = {
  claim: "Aufmaß und Baustellendokumentation aus Drohnenflügen, selbst gehostet.",
  columns: [
    {
      title: "Projekt",
      links: [
        { label: "Quellcode auf GitHub", href: REPO },
        { label: "Image auf Docker Hub", href: "https://hub.docker.com/r/tristanteu/fixpunkt" },
      ],
    },
  ],
  legal: {
    text: "Fixpunkt ersetzt kein amtliches Aufmaß. Ergebnisse vor der Abrechnung mit Lieferscheinen oder einem Aufmaß plausibilisieren.",
    links: [
      { label: "Impressum", href: "https://teufel-it.de/de/impressum/" },
      { label: "Datenschutz", href: "https://speicherstadt.org/datenschutz/" },
    ],
  },
};
