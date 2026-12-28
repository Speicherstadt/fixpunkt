// docs/ als Website unter https://speicherstadt.org/fixpunkt/; das meiste kommt aus @speicherstadt/docs
// (Speicherstadt/bausteine). .github/workflows/docs.yml veröffentlicht sie.
import { readFileSync } from "node:fs";
import { docsConfig } from "@speicherstadt/docs";
import { defineConfig } from "astro/config";
import { footer } from "./src/footer.ts";
import { movedAnchors } from "./src/moved-anchors.ts";
import { nav } from "./src/nav.ts";
import { DESCRIPTION, LANGUAGES, REPO, SITE, structuredData } from "./src/site.ts";
import { symbols } from "./src/symbols.ts";

// Die Version im Kopf: aus Cargo.toml, die „Bump version“ hebt
const version = readFileSync(new URL("../Cargo.toml", import.meta.url), "utf8").match(
  /^version = "([^"]+)"/m,
)?.[1];

export default defineConfig(
  docsConfig({
    site: SITE,
    title: "Fixpunkt",
    description: DESCRIPTION,
    languages: LANGUAGES,
    // Wie die Anker bisher gebaut wurden: Umlaute bleiben
    anchors: "unicode",
    // Das Blau der bisherigen Website; der Hauptknopf bleibt wie dort schwarz oder weiß
    accent: { light: "#2563eb", dark: "#3b82f6" },
    version,
    repo: REPO,
    nav,
    movedAnchors,
    symbols,
    footer,
    files: ["*.png", "*.pdf", "assets/icon.svg"],
    pictures: "screenshot*.png",
    previewImage: "social-preview.png",
    structuredData,
    starlight: { logo: { src: "../docs/assets/icon.svg" } },
  }),
);
