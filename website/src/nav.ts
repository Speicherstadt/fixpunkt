import type { Nav } from "@speicherstadt/docs";

/** Das Menü: Datei ohne .md und ihr Name, zugleich Titel einer Seite ohne eigenes `title:`. Neue Seiten hier ergänzen. */
export const nav: Nav = [
  ["index", "Start"],
  ["funktionen", "Funktionsumfang"],
  {
    label: "Betrieb",
    items: [
      ["geraete", "Geräte"],
      ["recht", "Abrechnung und Recht"],
      ["installation", "Installation"],
      ["konfiguration", "Konfiguration"],
      ["backup", "Backup und Updates"],
      ["support", "Gehostet oder mit Partner"],
    ],
  },
  {
    label: "Bedienung",
    items: [
      ["erste-schritte", "Erste Schritte"],
      ["aushub", "Aushub berechnen"],
      ["abrechnung", "Abrechnung"],
      ["berechnungen", "Haufwerk, Soll/Ist, Zeitreihe, Export, Passpunkte"],
      ["ansicht", "Ansicht, 3D und Messen"],
      ["flugplanung", "Flugplanung"],
      ["drohnenfotos", "Drohnenfotos auswerten"],
      ["plaene", "Pläne (DXF)"],
      ["dokumentation", "Dokumentation"],
      ["daten", "Daten vorbereiten"],
      ["benutzer", "Benutzer und Rollen"],
    ],
  },
  {
    label: "Hintergrund",
    items: [
      ["methode", "Methode und Genauigkeit"],
      ["kommandozeile", "Kommandozeile"],
      ["architektur", "Architektur"],
      ["entwicklung", "Entwicklung und Tests"],
      ["mitwirken", "Mitwirken"],
      ["roadmap", "Roadmap"],
    ],
  },
];
