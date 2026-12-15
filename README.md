# Sachsen-Anhalt Furs

Eine moderne, statische Anlaufstelle für die Furry-Community in Sachsen-Anhalt.

## Wo trage ich Inhalte ein?

**Fast alle regelmäßig wechselnden Inhalte stehen an einer einzigen Stelle:**

`assets/js/content.js`

Dort findest du diese Bereiche:

| Bereich | Was kommt hinein? |
| --- | --- |
| `groups` | Gruppen, Vereine, Firmen und Projekte |
| `events` | Furmeets, Stammtische und Veranstaltungen |
| `regions` | Regionen und Städte |
| `contact` | Kontakt-E-Mail-Adresse |

### Beispiel: Eine Gruppe eintragen

Füge innerhalb des Arrays `groups` ein Objekt ein:

```js
{
    name: "Meine Furry-Gruppe",
    category: "Community-Gruppe",
    location: "Magdeburg",
    description: "Wir treffen uns regelmäßig und freuen uns über neue Gesichter.",
    link: "https://example.org"
}
```

Mehrere Einträge werden durch Kommas getrennt.

### Beispiel: Eine Veranstaltung eintragen

```js
{
    title: "Sommer-Furmeet",
    date: "2027-06-12",
    location: "Halle (Saale)",
    description: "Ein gemeinsamer Nachmittag im Grünen.",
    link: "https://example.org/veranstaltung"
}
```

Das Datum bitte im Format `JJJJ-MM-TT` angeben.

### Kontaktadresse eintragen

Im Bereich `contact`:

```js
contact: {
    email: "kontakt@example.org"
}
```

## Welche Datei macht was?

| Datei | Aufgabe |
| --- | --- |
| `index.html` | Startseite |
| `gruppen.html` | Seite für Gruppen und Projekte |
| `veranstaltungen.html` | Veranstaltungskalender |
| `regionen.html` | Regionenübersicht |
| `kontakt.html` | Kontaktinformationen |
| `assets/js/content.js` | **Hier pflegst du die Inhalte** |
| `assets/js/main.js` | Navigation und Darstellung der Inhalte |
| `assets/css/style.css` | Farben, Abstände und Layout |
| `assets/img/` | Bilder und Grafiken |

**Wichtig:** Für normale Einträge musst du weder `main.js` noch `style.css` bearbeiten.

## Lokal testen

Im Projektordner:

```bash
python3 -m http.server 8080
```

Danach im Browser `http://localhost:8080` öffnen.

## Technik

- HTML5, CSS3 und Vanilla JavaScript
- Keine Frameworks, Datenbank, Cookies oder Tracking-Skripte
- Keine automatisch eingebundenen externen Ressourcen
- Responsive Layout und mobile Navigation

## Vor dem Livegang

- Impressum mit vollständigen Anbieterangaben ergänzen
- Datenschutzhinweise mit tatsächlichem Hosting, Log-Feldern und konkreter Speicherfrist abgleichen
- Kontaktadresse ergänzen
- Gruppen und Veranstaltungen nur mit Freigabe veröffentlichen
- Domain und Sitemap-URL prüfen
