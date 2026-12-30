# 5bar am Baumgärtli

Begehbare 3D-Welt am Tauchplatz Baumgärtli in Immensee: Kleider von 5bar.ch anprobieren, spazieren, abtauchen.

Das Spiel besteht nur aus HTML, CSS und JavaScript. Es braucht keinen Build-Schritt und läuft direkt auf GitHub Pages.

## Was ändere ich wo?

| Ich möchte … | Datei oder Ordner |
| --- | --- |
| Artikel, Preis oder Link ändern | `js/katalog/` (eine Datei pro Gruppe, eine Zeile pro Artikel) |
| Aufdruck austauschen | `bilder/motive/`, Name in `js/daten/bilder.js` |
| Produktbild austauschen | `bilder/produkte/` (Dateiname = `id` im Katalog) |
| Ein Kleidungsstück anders bauen | `js/kleider/` |
| Gesicht, Augen, Haare, Gang | `js/figur/` |
| Etwas draussen (Autos, Tafel, Bäume …) | `js/welt/` |
| Füllstation | `js/fuellstation/` |
| Etwas unter Wasser | `js/tauchplatz/` und `js/tiere/` |
| Laden innen, Mia und ihre Sprüche | `js/laden/` |
| Design Studio, Alea und ihre Sprüche | `js/studio/` |
| Tauchguide Nik, Buddy und Buddycheck (`buddy.js`), Rüstbank, die drei Tauchgänge (Tiefen, Zeiten, Texte in `routen.js`) und der Film | `js/tauchguide/` |
| Steuerung, Kamera, Ablauf | `js/spiel/` |
| Schrittgeräusche | `js/spiel/toene.js` (Lautstärke: `laut`), Aufnahme in `js/daten/schritte.js` |
| Lichtleiter in der Dose | `js/tauchplatz/lichtleiter-25m.js`, Karte und Lampe `js/spiel/lichtleiter.js` |
| Hase und Gartenzwerg | `js/tauchplatz/hase-und-zwerg-22m.js` |
| Tauchprofil beim Deep-Tauchgang | `js/tauchguide/profil.js`, Tauchminuten in `routen.js` (`minuten`) |
| Doppelgerät füllen | `js/spiel/doppel-fuellen.js` (Ablauf: `PLAN`) |
| Reglersätze auf der Rüstbank | `js/tauchguide/reglersatz.js` |
| Ersatzlampe, Tafel, Boje | `js/kleider/zusatzausruestung.js`, Packen in `film.js` (`ZUSATZ`) |
| Steg beim Restaurant | `js/welt/steg.js` |
| Musik und Geräusche je Ort | `js/spiel/toene.js` (`TON.orte`: Laden, draussen, tauchen; Lautstärke: `laut`), Aufnahmen in `toene/` |
| Aussehen der Knöpfe und Karten | `css/stil.css` |

`js/daten/` enthält grosse Rohdaten (Körper, Hände, Karte) und wird normalerweise nicht von Hand geändert.

## Ein neues Objekt einbauen

1. Neue Datei anlegen, zum Beispiel `js/welt/boot.js`, und den Inhalt in `{ … }` setzen.
2. In `index.html` eine Zeile beim passenden Abschnitt ergänzen. Die Reihenfolge ist wichtig: Spätere Dateien benutzen frühere.
3. `node werkzeug/pruefen.js` ausführen.

Nützlich: `W(objekt, x, y, z)` stellt etwas in die Welt, `ground(x, z)` gibt die Bodenhöhe, `block.push([x, z, radius])` macht es undurchdringbar.

## Schnell testen

Mit einem Anhang an der Adresse startet das Spiel direkt am gewünschten Ort:

`index.html#laden`, `#studio`, `#fuellstation`, `#ufer`, `#tauchen`

Zum Ausprobieren auf dem eigenen Computer braucht es einen kleinen Webserver, weil der Browser Bilder aus Dateien sonst sperrt:

```
python3 -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

## Auf GitHub Pages veröffentlichen

Settings → Pages → Branch `main`, Ordner `/ (root)`.

## Quellen

- three.js r149 (MIT), geladen von cdn.jsdelivr.net
- Körper, Haut und Haare: MakeHuman (CC0)
- Schriften Barlow und Barlow Condensed: Google Fonts (OFL)
- Logos, Motive und Produktbilder: © 5bar.ch, nicht zur Weiterverwendung freigegeben
- Zugersee-Karte: eigene Bearbeitung, Geodaten © swisstopo
- Seegrund: aus swissBATHY3D abgeleitet, © swisstopo
- Musik und Geräusche: Pixabay (Content License), für diese Welt geschnitten und gemischt. Bitte nicht einzeln weitergeben, die Originale gibt es auf pixabay.com
  - Schritte: «Walking on concrete»
  - Tauchen: «Diving effect» von peterpiotr
  - Laden: «Background music» von gr0za
  - Draussen: «Nature» von monume
- Fotos von Markus, Claudia und Mike: mit Einverständnis, nicht zur Weiterverwendung
