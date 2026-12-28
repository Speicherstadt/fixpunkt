---
title: "API der Abrechnung: Aufmaß, Lieferscheine"
description: >-
  Aufmaß, GAEB X31, Lieferscheine, Schichten und Freigaben der Fixpunkt-Abrechnung per HTTP abrufen und pflegen, mit API-Token.
---

# Abrechnung über die API

Mit einem [API-Token](benutzer.md#api-tokens) übernimmst du Lieferscheine aus anderen Programmen und holst das
Aufmaß ab. Was die Werte bedeuten, steht unter [Abrechnung](abrechnung.md).

## Aufrufe

| Was | Aufruf |
|---|---|
| Kennwerte lesen, ersetzen | `GET`/`PUT /api/sites/{id}/billing/settings` |
| Aufmaß als JSON | `GET /api/sites/{id}/billing?from={Aufnahme}&to={Aufnahme}` |
| Aufmaßblatt als PDF | `GET /api/sites/{id}/billing.pdf?from=…&to=…` |
| GAEB X31 | `GET /api/sites/{id}/billing.x31?from=…&to=…` |
| Lieferscheine | `GET`/`POST /api/sites/{id}/deliveries`, `DELETE /api/deliveries/{id}` |
| CSV einlesen | `PUT /api/sites/{id}/deliveries.csv` (Datei als Körper) |
| Schichten | `layers` in `PUT /api/sites/{id}/billing/settings` (`name`, `bottomM`, `lvPosition`, `unitPrice`, `priceUnit`) |
| Freigaben | `GET`/`POST /api/sites/{id}/billing/shares`, `DELETE /api/billing/shares/{id}`, `GET …/{id}/pdf` |
| Freigabe ohne Anmeldung | `GET /api/public/shares/{token}`, `POST …/decision`, `GET …/pdf` |
| Preis am Bereich | `PATCH /api/regions/{id}` mit `lvPosition`, `unitPrice`, `priceUnit` (`m3`, `m3_loose`, `t`) |
