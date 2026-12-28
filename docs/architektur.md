---
title: "Architektur: Rust, SQLite, React"
description: >-
  Wie Fixpunkt aufgebaut ist: eine Rust-Programmdatei mit Web-UI und Rechenkern, ihre Module, der Ablauf einer Berechnung und das Datenmodell.
---

# Architektur

```mermaid
flowchart LR
  B[Browser<br>Web-UI] -- HTTP, SSE --> A[axum<br>/api]
  A --> D[(SQLite)]
  A --> F[Datenverzeichnis<br>Aufnahmen, Ergebnisse]
  A --> Q[Job-Warteschlange]
  Q --> R[Rechenkern<br>crates/processing]
  R --> F
```

**Eine Programmdatei:** der Rust-Server liefert die gebaute Web-UI selbst aus (`rust-embed`), speichert in SQLite
und einem Ordner und rechnet im selben Prozess.

Aufbau wie
[haul](https://github.com/firsttris/haul); die Technik folgt
[tech-stack.md](https://github.com/firsttris/workflows/blob/main/tech-stack.md), Abweichungen stehen unter [Konventionen](entwicklung.md#konventionen).

| Bereich | Ort | Technik |
|---|---|---|
| Rechenkern | `crates/processing` | Rust: LAS/LAZ, E57, GeoTIFF, Orthofoto, Raster, Bodenfilter, Volumen, Helmert, UTM/Geoid, Exporte |
| Server | `crates/server` | tokio, axum, sqlx (SQLite), Server-Sent Events, argon2id |
| Web-UI | `ui` | Bun, Vite, React, TanStack Router + Query, Komponenten im shadcn/ui-Stil auf Radix, Tailwind 4, Paraglide (de/en); Karte mit Leaflet, 3D mit three.js (nachgeladen) |
| E2E | `e2e` | Playwright gegen die echte Programmdatei |
| Auslieferung | `docker`, `scripts/install.sh` | Image in drei Stufen, statische musl-Programmdateien |

## Server

| Modul | Aufgabe |
|---|---|
| `api.rs` | Routen unter `/api`, Live-Ereignisse |
| `auth/` | Anmelden, Sitzungen, Rollen, API-Tokens, Passkeys |
| `sites.rs` | Baustellen und Bereiche |
| `captures.rs` | Aufnahmen hochladen, ändern, löschen |
| `uploads.rs` | fortsetzbarer Upload nach tus 1.0 |
| `jobs/` | Warteschlange in SQLite, Worker im Prozess |
| `odm/` | Drohnenfotos über NodeODM |
| `compute/` | Brücke zum Rechenkern |
| `view.rs`, `points.rs`, `ortho.rs` | Daten für 2D-Ansicht, Punktwolke und Orthofoto |
| `markers/`, `plans/` | Dokumentation und DXF-Pläne |
| `billing/` | Aufmaß, Lieferscheine, GAEB X31, Freigaben |
| `dashboard/`, `layouts.rs` | Überblick je Baustelle und eigene Anordnung |
| `location.rs` | Lage der Baustellen für die Karte |
| `flightplan.rs` | Flugplanung und KMZ |
| `report/` | PDF-Berichte |
| `events.rs` | Live-Ereignisse (Server-Sent Events) |
| `db.rs`, `config.rs`, `state.rs` | Datenbank, Einstellungen, gemeinsamer Zustand |
| `crypto.rs`, `error.rs`, `ui.rs` | Tokens und Passwörter, Fehlerschlüssel, eingebettete UI |

Dateien, Endpunkte und Eigenheiten je Modul stehen in den
[Modulen des Servers](https://github.com/Speicherstadt/fixpunkt/blob/main/docs/internals/server-module.md).

## Ablauf einer Berechnung

1. Upload streamt die Datei nach `captures/<id>/`; ein Prüfauftrag liest sie und speichert Punktzahl und Ausdehnung.
2. „Aushub berechnen“ prüft die Eingaben und reiht einen Auftrag ein.
3. Ein Worker übernimmt ihn (`UPDATE … RETURNING` in SQLite), rechnet im Thread-Pool und schreibt Ergebnis und
   `diff.tif` nach `jobs/<id>/`.
4. Jeder Statuswechsel geht als Ereignis an alle offenen Browser; die UI lädt nur die betroffenen Listen neu.

## Datenmodell

Baustelle → Aufnahmen, Bereiche, Aufträge, Pläne, Markierungen (Dokumentation), Lieferscheine, Kennwerte und
Schichten, Freigaben; Benutzer mit Rolle, Sitzungen, Passkeys, API-Tokens und eigenem Überblick je Baustelle.

Eine Instanz gehört einer Firma;
Mandanten kommen erst, wenn eine Instanz mehrere Firmen bedienen soll.
