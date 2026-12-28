import type { MovedAnchors } from "@speicherstadt/docs";

/** Abschnitte, die auf andere Seiten umgezogen sind: Alte Links landen weiter richtig (check:dist prüft die Ziele). */
export const movedAnchors: MovedAnchors = {
  "erste-schritte": {
    "überblick-anpassen": "baustellen-ueberblick#überblick-anpassen",
    "bericht-zusammenstellen": "baustellen-ueberblick#bericht-zusammenstellen",
  },
  abrechnung: {
    "über-die-api": "abrechnung-api#aufrufe",
  },
  geraete: {
    "für-die-ios-app": "geraete#was-du-wofür-brauchst",
    "zum-messen-auf-der-baustelle": "geraete#rtk-rover-für-kontrollpunkte",
    "zum-entwickeln": "geraete#was-du-wofür-brauchst",
    "was-man-wofür-braucht": "geraete#was-du-wofür-brauchst",
  },
  dokumentation: {
    dokumentation: "dokumentation#baustelle-dokumentieren",
  },
};
