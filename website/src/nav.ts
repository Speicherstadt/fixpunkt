import type { Nav } from "@speicherstadt/docs";

/** Das Menü: Datei ohne .md und ihr Name, zugleich Titel einer Seite ohne eigenes `title:`. Neue Seiten hier ergänzen. */
export const nav: Nav = [
  ["index", "Start"],
  ["ueberblick", "Dokumentation"],
  ["funktionen", "Funktionsumfang"],
  {
    label: "Loslegen",
    items: [
      ["erste-schritte", "Erste Schritte"],
      ["geraete", "Geräte"],
      ["flugplanung", "Flugplanung"],
      ["drohnenfotos", "Drohnenfotos auswerten"],
      ["daten", "Daten vorbereiten"],
    ],
  },
  {
    label: "Auswerten",
    items: [
      ["aushub", "Aushub berechnen"],
      ["berechnungen", "Haufwerk, Soll/Ist, Export"],
      ["ansicht", "Ansicht, 3D und Messen"],
      ["baustellen-ueberblick", "Baustellen-Überblick"],
      ["dokumentation", "Baustelle dokumentieren"],
      ["plaene", "Pläne (DXF)"],
    ],
  },
  {
    label: "Abrechnen",
    items: [
      ["abrechnung", "Abrechnung"],
      ["recht", "Abrechnung und Recht"],
      ["methode", "Methode und Genauigkeit"],
    ],
  },
  {
    label: "Betrieb",
    items: [
      ["installation", "Installation"],
      ["konfiguration", "Konfiguration"],
      ["backup", "Backup und Updates"],
      ["benutzer", "Benutzer und Rollen"],
      ["support", "Gehostet oder mit Partner"],
    ],
  },
  {
    label: "Entwicklung",
    items: [
      ["abrechnung-api", "API der Abrechnung"],
      ["kommandozeile", "Kommandozeile"],
      ["architektur", "Architektur"],
      ["entwicklung", "Entwicklung und Tests"],
      ["mitwirken", "Mitwirken"],
    ],
  },
];
