# Herzenergie Allgäu: Website

Statische Website (HTML, CSS, etwas JavaScript). Kein Build-Schritt, keine Datenbank.

## Aufbau

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Startseite |
| `begleitung-coaching.html`, `energie-koerper.html`, `rituale-gemeinschaft.html`, `kinder-familie.html` | die vier Themenwelten |
| `termine.html` | alle Termine mit Filter |
| `ueber-mich.html`, `gutscheine-shop.html` | Über mich, Gutscheine & Shop |
| `impressum.html`, `datenschutz.html`, `404.html` | Rechtliches, Fehlerseite |
| `js/termine.js` | **alle Termine** (hier neue Termine eintragen) |
| `css/style.css` | Gestaltung |
| `img/`, `fonts/` | Bilder und Schriften (lokal, kein Google-Abruf) |

## Termine pflegen

`js/termine.js` öffnen und oben in der Liste eine Zeile ergänzen, zum Beispiel:

```js
{ datum: "2027-01-12", titel: "Vollmond-Kakao-Zeremonie", zeit: "19 bis 21 Uhr", ort: "Burgberg", preis: "30 €", welt: "rituale", art: "kakao" },
```

Vergangene Termine verschwinden automatisch. Speichern, committen, pushen.

## Vor dem Livegang

- In `datenschutz.html` die Platzhalter in eckigen Klammern ersetzen (Hoster, Speicherdauer der Logfiles).
- Impressum und Datenschutz rechtlich prüfen lassen.
