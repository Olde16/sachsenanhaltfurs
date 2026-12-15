# Inhalte eintragen – Kurzanleitung

Du musst für normale Datenänderungen nur diese Datei öffnen:

**`assets/js/content.js`**

Die Datei ist in vier Bereiche aufgeteilt. Bitte nur die Werte zwischen den Anführungszeichen ändern und die Kommas stehen lassen.

## 1. Gruppe, Verein, Firma oder Projekt

Im Bereich `groups`:

```js
{
    name: "Name der Gruppe",
    category: "Verein",
    location: "Magdeburg",
    description: "Was macht die Gruppe? Wer kann mitmachen?",
    link: "https://beispiel.de"
}
```

- `name`: Name des Eintrags
- `category`: z. B. Community-Gruppe, Verein, Künstler oder Unternehmen
- `location`: Stadt oder Region
- `description`: kurze Vorstellung
- `link`: Website oder öffentlicher Infokanal; ohne Link leer lassen

## 2. Veranstaltung

Im Bereich `events`:

```js
{
    title: "Name des Treffens",
    date: "2027-06-12",
    location: "Halle (Saale)",
    description: "Kurze Beschreibung des Treffens.",
    link: "https://beispiel.de/treffen"
}
```

Das Datum immer als Jahr-Monat-Tag eintragen: `JJJJ-MM-TT`.

## 3. Region

Im Bereich `regions`:

```js
{
    name: "Stadt oder Region",
    subtitle: "Region / Landkreis",
    description: "Kurze Beschreibung.",
    color: "blue"
}
```

Erlaubte Farben: `blue`, `pink`, `green`, `yellow`, `lilac`, `peach`.

## 4. Kontaktadresse

Im Bereich `contact`:

```js
contact: {
    email: "kontakt@beispiel.de"
}
```

## Mehrere Einträge

Jeder Eintrag kommt in geschweifte Klammern. Zwischen zwei Einträgen steht ein Komma:

```js
groups: [
    {
        name: "Erste Gruppe",
        category: "Community-Gruppe",
        location: "Magdeburg",
        description: "Beschreibung der ersten Gruppe.",
        link: ""
    },
    {
        name: "Zweite Gruppe",
        category: "Verein",
        location: "Halle (Saale)",
        description: "Beschreibung der zweiten Gruppe.",
        link: "https://beispiel.de"
    }
],
```

**Wichtig:** Das Komma nach einem Eintrag nicht vergessen, wenn danach noch ein weiterer folgt. Der letzte Eintrag im Bereich braucht kein Komma.

## Was sollte ich nicht bearbeiten?

- `assets/js/main.js`: steuert die Navigation und zeigt die Daten an.
- `assets/css/style.css`: steuert Farben, Abstände und Layout.
- Die HTML-Dateien: enthalten den Seitenaufbau.

Für normale Gruppen-, Veranstaltungs- und Kontaktdaten reicht `content.js`.
