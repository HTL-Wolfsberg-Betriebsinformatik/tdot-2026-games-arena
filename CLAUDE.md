# CLAUDE.md – tdot-2026-games

Sammlung von Browser-Spielen für den **Tag der offenen Tür 2026** (HTL). Ziel: alle Spiele über **GitHub Pages** veröffentlichen, mit einer **Übersichtsseite** im Root, von der aus jedes Spiel startbar ist. Es kommen laufend neue Spiele dazu.

Sprache im Projekt: **Deutsch** (UI-Texte, Beschreibungen, Commit-Messages dürfen deutsch sein).

## Grundprinzipien

- **Rein statisch, kein Build-Schritt.** Nur HTML, CSS, Vanilla JavaScript. Kein npm, kein Bundler, kein Framework. GitHub Pages liefert die Dateien 1:1 aus.
- **Offline-tauglich bevorzugt.** Keine externen CDNs/Fonts nötig, damit Spiele am TdoT auch ohne stabiles WLAN laufen. Falls doch extern eingebunden, im Spiel-Steckbrief vermerken.
- **Spiele sind voneinander unabhängig.** Ein Spiel darf keine Dateien eines anderen Spiels referenzieren. Gemeinsame Dateien (falls je nötig) liegen unter `shared/`.
- **Spiel-Code nur ändern, wenn ausdrücklich gewünscht.** Die Spiele stammen von verschiedenen Autor:innen (Schüler:innen). Für die Veröffentlichung nur das Nötigste anpassen (Dateinamen, Pfade, localStorage-Keys, Zurück-Link) und das im Gespräch klar benennen.

## Verzeichnisstruktur (Zielzustand)

```
/
├── index.html          # Übersichtsseite (Spiele-Galerie)
├── games.json          # Manifest: Liste aller Spiele + Metadaten
├── .nojekyll           # Jekyll-Verarbeitung auf GitHub Pages deaktivieren
├── CLAUDE.md
├── shared/             # optional: gemeinsame Assets der Übersichtsseite
└── <spiel-slug>/       # ein Ordner pro Spiel
    ├── index.html      # Einstiegspunkt – immer index.html!
    ├── README.md       # optional: kurze Spielerklärung
    ├── thumbnail.png   # optional: Vorschaubild für die Übersicht (z. B. 640×360)
    └── ...             # weitere JS/CSS/Assets des Spiels
```

### Konventionen pro Spiel

- **Ordnername = Slug**: nur Kleinbuchstaben, Ziffern, Bindestriche (`coin-runner`, `schulflucht`). Keine Leerzeichen, Umlaute oder Sonderzeichen – der Ordnername wird Teil der URL.
- **Einstieg heißt `index.html`**, damit `https://<user>.github.io/<repo>/<slug>/` direkt funktioniert.
- **Alle Pfade relativ** (`style.css`, `./assets/x.png`), niemals absolut (`/style.css`), da die Seite unter `/<repo>/` liegt.
- **Beschreibung als `README.md`** im Spielordner (nicht `<slug>.md` o. Ä.).
- **localStorage-Keys mit Slug präfixen** (`coin-runner:highscore`). Auf GitHub Pages teilen sich **alle Spiele denselben Origin** – gleich benannte Keys (`highscore`) würden sich gegenseitig überschreiben.
- **Zurück zur Übersicht**: Jedes Spiel sollte einen dezenten Link `../` zurück zur Galerie haben (am TdoT wichtig, damit Besucher:innen wechseln können, ohne die Adressleiste zu nutzen). Darf das Gameplay nicht stören.

## games.json (Manifest)

Die Übersichtsseite liest `games.json` per `fetch()` und rendert daraus die Karten. Neues Spiel = Ordner anlegen + Eintrag hier ergänzen.

```json
[
  {
    "slug": "coin-runner",
    "title": "Coin Runner – Ultimate Boss Edition",
    "author": "Name / Klasse",
    "genre": "Arcade-Runner",
    "description": "Ein bis zwei Sätze für die Karte.",
    "controls": "Leertaste springen, X schießen",
    "platform": ["desktop", "mobile"],
    "thumbnail": "coin-runner/thumbnail.png"
  }
]
```

- `slug` muss exakt dem Ordnernamen entsprechen.
- Fehlende optionale Felder (`thumbnail`, `author`, …) muss die Übersicht sauber abfangen (Platzhalter statt kaputtem Bild).
- Hinweis: `fetch()` auf `games.json` funktioniert **nicht** per `file://`. Lokal immer über einen Webserver testen (siehe unten).

## Übersichtsseite (`/index.html`)

- Eine einzelne HTML-Datei (CSS/JS inline oder unter `shared/`).
- Zeigt alle Spiele als Karten/Grid: Titel, Vorschaubild, Kurzbeschreibung, Steuerung, Autor:in, Button „Spielen".
- Muss auf großem Bildschirm (Präsentations-PC/Beamer) und am Handy gut aussehen.
- Optischer Stil: verspielt/arcade-artig passend zu den Spielen, aber gut lesbar.

## Lokal testen

```bash
# im Projekt-Root
python3 -m http.server 8000
# → http://localhost:8000/
```

Dabei prüfen: Übersicht lädt alle Einträge aus `games.json`, jeder Link öffnet das Spiel, Zurück-Link funktioniert, keine 404 in der Browser-Konsole.

## Deployment (GitHub Pages)

- Repo auf GitHub, Pages aktivieren: *Settings → Pages → Deploy from a branch → `main` / `(root)`*.
- `.nojekyll` im Root, damit Dateien/Ordner unverändert ausgeliefert werden.
- URL-Schema: `https://<user>.github.io/<repo>/` (Übersicht) bzw. `…/<repo>/<slug>/` (Spiel).
- Keine Secrets, keine Server-Logik – alles ist öffentlich.

## Checkliste: neues Spiel aufnehmen

1. Ordner `<slug>/` anlegen (Konvention siehe oben).
2. Einstiegsdatei auf `index.html` umbenennen, Pfade auf relativ prüfen.
3. Beschreibung als `README.md` ablegen (falls vorhanden).
4. localStorage-Keys auf Slug-Präfix prüfen/anpassen.
5. Zurück-Link zur Übersicht ergänzen.
6. Optional `thumbnail.png` (Screenshot) hinzufügen.
7. Eintrag in `games.json` ergänzen.
8. Lokal mit `python3 -m http.server` testen.

## Aktueller Stand der Spiele

| Ordner | Einstieg (aktuell) | Beschreibung (aktuell) | Spiel | Offene Punkte |
|---|---|---|---|---|
| `coin-runner/` | `coin-runner.html` | `coin-runner.md` | Coin Runner – Arcade-Runner mit Bossfights | → `index.html`, `README.md`; nutzt localStorage |
| `kerschbaumer/` | `index.html` ✅ | `kerschbaumer.md` (eigentlich der Entwicklungs-Prompt, sehr lang) | NEON CORE – Neon-Space-Shooter (Kerschbaumer Raphael) | Ordner ggf. → `neon-core`; kurze `README.md` erstellen; nutzt localStorage |
| `schulflucht/` | `Schulflucht – Das Escape-Room-Spiel.html` | `Schulflucht – Das Escape-Room-Spiel.md` | Schulflucht – Escape-Room im Schulhaus | Dateinamen mit Leerzeichen/Gedankenstrich → `index.html`, `README.md` |
| `zombie/` | `index.html` ✅ (+ `game.js`, `style.css`) | – | Zombie Survival – HTL Wolfsberg | `README.md` fehlt; nutzt localStorage |

Noch nicht vorhanden: `index.html` (Übersicht), `games.json`, `.nojekyll`, Git-Repository.
Diese Tabelle aktuell halten, wenn Spiele hinzukommen oder Punkte erledigt sind.
