/** Was mehrere Dateien der Website brauchen: Adresse, Repository, Sprache, Beschreibung. */

export const SITE = "https://speicherstadt.org/fixpunkt";
export const REPO = "https://github.com/Speicherstadt/fixpunkt";
export const DESCRIPTION =
  "Fixpunkt: Aufmaß und Baustellendokumentation aus Drohnenflügen, selbst gehostet. Aushub, Auftrag und Haufwerke je Abrechnungsbereich mit Bodenfilter für Bagger und Bewuchs, Aufmaß mit Preisen, Lieferscheinen und GAEB X31, Fotos, Zwangspunkte und Pläne – eine Programmdatei, ETRS89/UTM32.";
export const LANGUAGES = { de: "Deutsch" };

/** Suchmaschinen lesen die Startseite als Anwendung (schema.org); das Vorschaubild setzt das Paket dazu */
export const structuredData = {
  de: {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Fixpunkt",
    url: `${SITE}/`,
    description: DESCRIPTION,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Vermessung, Massenermittlung",
    operatingSystem: "Linux, Docker",
    inLanguage: "de",
  },
};
