---
title: "Drohne, Server und Rover: was du brauchst"
description: >-
  Welche Drohne, welcher Server und welcher RTK-Rover zu Fixpunkt passen, mit Richtpreisen und den Pflichten vor dem ersten Flug.
---

# Geräte

Was du für Fixpunkt brauchst: Drohne und Server, je nach Einsatz einen Rover. Preise sind Richtwerte (Stand
November 2026, inkl. MwSt. bei Endgeräten, netto bei Servern und Vermessungsgeräten); prüf sie vor dem Kauf.

## Was du wofür brauchst

| Gerät | Was es macht | Wann |
|---|---|---|
| **Drohne mit RTK** | fliegt die Baugrube automatisch ab, Fotos mit cm-genauer Position für das Geländemodell | Hauptwerkzeug für Baugruben, Haufwerke, Flächen |
| **Server** | Fixpunkt selbst und NodeODM für die Auswertung der Drohnenfotos | immer |
| **RTK-Rover** | misst auf dem Lotstab einen Punkt auf 1–2 cm, etwa Passpunkte | zur Kontrolle der Drohne |

Jedes Verfahren braucht zweierlei: die **Form** des Geländes (Kamera, Laserscanner) und die **Lage** in
Landeskoordinaten (RTK). Eine RTK-Drohne hat beides eingebaut; ein Handlaserscanner braucht einen Rover.

## Drohne

**Empfehlung: DJI Matrice 4E** (EU-Version, Klasse C2), ca. 4.500–4.900 € mit Fernsteuerung DJI RC Plus 2.

- **RTK eingebaut:** mit SAPOS-Korrekturdaten cm-genau, ohne Passpunkte und ohne Rover
- 4/3-Zoll-Kamera mit mechanischem Verschluss – wichtig für scharfe Kartierfotos in Bewegung
- Kartierflüge in DJI Pilot 2; die Route plant Fixpunkt ([Flugplanung](flugplanung.md))
- eine Baugrube: etwa 5–15 Minuten Flug

Eine günstigere Kameradrohne ohne RTK bräuchte bei jedem Flug 5–10 eingemessene Passpunkte, also zusätzlich einen
Rover und jedes Mal deutlich mehr Arbeit vor Ort.

| Einmalig | ca. |
|---|---|
| DJI Matrice 4E mit RC Plus 2 | 4.500–4.900 € |
| 2 Ersatzakkus | 400 € |
| Bruchschutz (optional) | 400–600 € |
| Kompetenznachweis A1/A3 und A2 (Luftfahrt-Bundesamt) | 50–300 € |
| Betreiberregistrierung (e-ID) | 20–50 € |
| **Summe** | **ca. 5.400–6.300 €** |
| Drohnen-Haftpflicht (Pflicht, jährlich) | 100–300 € |

Betreiber – Registrierung, Versicherung, Haftung – ist, wer die Drohne kauft und fliegt. Prüf vor jedem Flug die
Geozonen auf [dipul.de](https://www.dipul.de); über Wohngrundstücken braucht es die Zustimmung des Eigentümers.

### Alternative: Handlaserscanner

Ein Handlaserscanner mit SLAM erzeugt beim Umrunden der Grube eine sehr dichte Punktwolke,
ohne Führerschein und unabhängig vom Wetter, auch in schmalen Gräben und unter Bäumen. Er kennt aber seine Lage
in Landeskoordinaten nicht: 3–4 Zielmarken am Grubenrand werden einmal mit einem Rover eingemessen, jeder Scan
darauf ausgerichtet ([Passpunkte](berechnungen.md#passpunkte)). Fixpunkt liest E57 direkt.

## Server

Fixpunkt selbst braucht wenig; die Auswertung der Drohnenfotos mit NodeODM braucht Arbeitsspeicher.

| Einsatz | Empfehlung | ca. |
|---|---|---|
| Einstieg, Testflüge mit einigen hundert Fotos | 8 Kerne, 16 GB RAM, 256 GB NVMe | 40 €/Monat |
| Regelmäßige Baugrubenflüge (bis gut 1.000 Fotos) | 12 Kerne, **32 GB RAM**, 512 GB NVMe | 80 €/Monat |
| Archiv für Rohdaten und alte Baustellen | 500 GB–1 TB Speicher | 8–15 €/Monat |

Faustregel für NodeODM: etwa 32 GB RAM für 500 Fotos, 64 GB für 1.500. Rechnest du öfter große Flüge, ist ein
eigener Rechner günstiger: 16 Kerne, 64 GB RAM und eine NVIDIA-Grafikkarte mit 16 GB (NodeODM rechnet mit CUDA)
für etwa 3.000–3.500 €.

So setzt du beides auf: [Fixpunkt installieren](installation.md) und [NodeODM einrichten](drohnenfotos.md#nodeodm-einrichten).

## RTK-Rover für Kontrollpunkte

| Was | Empfehlung | ca. |
|---|---|---|
| RTK-Rover | Emlid Reach RX2, in der EU erhältlich, Schnittstelle offen dokumentiert | 2.000 € netto |
| Lotstab | Vermessungslotstab 2 m mit Libelle, für Passpunkte und Kontrollpunkte | 50–100 € |
| Korrekturdaten | SAPOS HEPS, in Baden-Württemberg kostenlos | 0 € |

Wie du mit den Punkten eine Aufnahme ausrichtest: [Passpunkte](berechnungen.md#passpunkte).
