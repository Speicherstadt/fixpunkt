---
title: "Entwicklung, Tests und Release"
description: >-
  Fixpunkt lokal bauen und starten, die Prüfungen der CI ausführen, Testschichten und Konventionen kennen, Screenshots erneuern und releasen.
---

# Entwicklung und Tests

## Loslegen

Voraussetzungen: Rust (stable), [Bun](https://bun.sh/) in der Version aus `packageManager` (`package.json`).

```bash
bun install
bun run dev    # Server auf :8080, UI mit Hot Reload auf http://localhost:5173 (admin / adminadmin)
```

## Prüfungen

Dieselben wie in der CI, grün vor jedem Push:

```bash
cargo fmt --all --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
bun run lint && bun run typecheck && bun run test && bun run build
bun run e2e
(cd website && bun install --frozen-lockfile && bun run build && bun run typecheck && bun run check:dist)   # wenn docs/ oder website/ geändert
```

`bun run lint` führt nach Biome auch [`checks`](https://github.com/firsttris/workflows#checks) aus (Einstellungen in
`checks.json`). Gemeldet werden:

- Dateien über 400 Zeilen
- Seiten, die `e2e/accessibility.spec.ts` nicht öffnet
- Texte der Oberfläche: beide Sprachen vollständig, alle genutzt, keiner im Code
- Kreise von Importen zwischen Modulen
- `let` in der UI außerhalb der Tests

Was es schon vorher gab, steht in `.checks/`. Neue oder gewachsene lange Funktionen meldet im Pull Request
[„PR-Regeln“](mitwirken.md#automatische-pruefungen).

Der GAEB-Export wird gegen das offizielle Schema geprüft, sobald `GAEB_X31_XSD` darauf zeigt (braucht `xmllint`;
die CI lädt das Schema von gaeb.de, lokal wird die Prüfung sonst übersprungen):

```bash
GAEB_X31_XSD=/pfad/GAEB_DA_XML_31_3.3_2023-01.xsd cargo test -p fixpunkt-server gaeb
```

## Konventionen

Technik nach [`tech-stack.md`](https://github.com/firsttris/workflows/blob/main/tech-stack.md) in firsttris/workflows.
Abweichungen und warum:

- **Backend in Rust statt TypeScript:** Punktwolken mit Millionen Punkten, Rasterrechnung, Bodenfilter –
  Performance zählt. axum/tokio, SQLite/sqlx, `tracing`, `anyhow` im Binary.
- **SQLite trotz mehrerer Nutzer:** ein Server, eine Programmdatei, keine weiteren Dienste (wie haul). PostgreSQL
  erst, wenn mehrere Dienste dieselbe Datenbank brauchen.
- **Single-Page-App statt TanStack Start:** der Rust-Server liefert die gebaute UI per `rust-embed` aus; Start
  bräuchte einen eigenen JavaScript-Server.
- **Login im Rust-Server** (argon2id, Sitzungs-Cookie, CSRF, Passkeys über `webauthn-rs`) statt Better Auth, das ein
  TypeScript-Backend voraussetzt.

Clean Code, funktional:

- klare Namen, kleine Funktionen, Abhängigkeiten übergeben, keine Duplikate
- reine Funktionen, Seiteneffekte an den Rändern, Fehler als Werte
- eine Datei macht eine Sache: ab ~400 Zeilen teilen, Funktionen ab ~80 Zeilen

Kein `let` im TypeScript und JavaScript der UI (Tests ausgenommen): zuerst eine Funktion extrahieren, die den Wert
zurückgibt, sonst `const` mit Ausdrücken, `map`/`filter`/`reduce` oder `Array.from`.

Mutation über Umwege, etwa ein leeres `{} as …`, das später `Object.assign` oder Zuweisungen füllen, ersetzt `const`
nicht.

**Oberfläche:** Gestaltung wie Kontext und Belegt: Zink-Tokens als CSS-Variablen (`ui/src/styles.css`), Geist,
eigene Komponenten im shadcn/ui-Stil auf Radix mit `cva` (`ui/src/components/ui`), lucide mit einer Linienstärke,
WCAG 2.2 AA. Farben nur als Token, Schrift- und Symbolgrößen auf der Skala.

## Testschichten

| Schicht | Ort | Was |
|---|---|---|
| Rechenkern | `crates/processing` | Unit-Tests je Modul gegen unabhängig bekannte Werte (Formel, numerische Kontrolle); `tests/cli.rs` ruft jeden Befehl an einer synthetischen Baustelle auf |
| Server | `crates/server` | Unit-Tests je Modul; `tests/api.rs` mit echtem Router, SQLite und Rechenkern, Aufträge deterministisch mit `jobs::run_pending` |
| UI | `ui/src/**/*.test.ts(x)` | Vitest und Testing Library; Server-Fehlertexte übersetzt, Gestaltungsregeln (`design-rules.test.ts`) |
| E2E | `e2e/` | Playwright gegen `target/debug/fixpunkt` mit eingebetteter UI und frischem Datenverzeichnis: kompletter Aushub mit Prüfung der m³, Rollen, axe (WCAG 2.2 AA) hell und dunkel, Tastatur, Handy; Elemente nach Rolle und Name suchen |
| Docker | CI | Image bauen, als Nicht-root starten, Health, UI, erster Admin |

## Screenshots und Doku

```bash
bun run docs:screenshots          # docs/screenshot-*.png, social-preview.png und die Beispiel-PDFs neu
cd website && bun install && bun run dev   # Doku unter http://localhost:4321/fixpunkt/
```

### Bilder auf GitHub

In GitHub nimmt **Update screenshots** die Bilder nach jedem erfolgreichen Release auf, wenn sich seit den letzten
Bildern etwas geändert hat, das sie zeigen (`ui/`, `crates/`, die Testdaten und Aufnahmen in `e2e/`). Er committet,
was sich geändert hat; danach baut **Docs** die Seite neu.

- **Zwischendurch:** **Actions → Update screenshots → Run workflow** (macht immer Bilder).
- **PDF-Vorschaubild:** `screenshot-pdf.png` rendert `pdftoppm` aus poppler-utils; fehlt es lokal, bleibt das alte Bild.
- **Ohne passenden Playwright-Browser:** `PW_CHROMIUM_PATH=/pfad/zu/chrome bun run docs:screenshots`.

### Website

Die Doku baut `website/` (Astro Starlight mit `@speicherstadt/docs`) bei einem Push auf `main`, der sie ändert, nach
GitHub Pages. Jede Seite braucht eine `description:`, eine neue Seite kommt ins Menü in `website/src/nav.ts`.
Seiten in `docs/internals/` werden nicht veröffentlicht.

## Release

**Actions → Bump version** hebt die Version in `Cargo.toml` und taggt `vX.Y.Z`. Der Tag startet `release.yml`:
Docker-Image `tristanteu/fixpunkt` (amd64 + arm64), GitHub-Release, statische Programmdateien und `install.sh`.
Voraussetzung: das Secret `DOCKER_PAT` (Docker-Hub-Token) im Repository.
