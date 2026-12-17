# Sachsen-Anhalt Furs

Statische Website ohne Build, externe Skripte oder Tracking. Inhalte in assets/js/content.js pflegen. Lokal mit einem HTTP-Server testen, anschließend manuell auf Apache bereitstellen.

## Inhalte pflegen

Alle Einträge stehen in `assets/js/content.js` in den Arrays `groups`, `events` und `supporters`. Die folgenden Beispiele sind fiktiv und dienen ausschließlich als Vorlage. Alle Felder sind Zeichenketten (Strings). Mehrere Objekte werden durch Kommas getrennt.

### Gruppen und Projekte (`groups`)

```js
{
    name: "Meine Furry-Gruppe",
    category: "Community-Gruppe",
    region: "Magdeburg",
    location: "Magdeburg",
    description: "Wir treffen uns regelmäßig und freuen uns über neue Gesichter.",
    link: "https://example.org"
}
```

| Feld | Bedeutung | Redaktionell erforderlich |
| --- | --- | --- |
| `name` | Öffentlicher Name der Gruppe oder des Projekts | Ja |
| `category` | Frei wählbare Kategorie, z. B. Community-Gruppe, Verein, Unternehmen oder Initiative; wird als Filter angeboten | Ja |
| `region` | Region für die Regionsauswahl und den Filter | Ja |
| `location` | Öffentlich sichtbare Ortsangabe; falls leer, wird die Region angezeigt | Nein |
| `description` | Kurzbeschreibung als Klartext, kein HTML | Ja |
| `link` | HTTPS-Adresse oder lokale Profilseite, z. B. `profiles/meine-gruppe.html` | Nein |

Vordefinierte Regionen (Schreibweise exakt übernehmen): Altmark, Magdeburg, Börde, Harz, Salzlandkreis, Anhalt, Mansfeld-Südharz, Halle (Saale), Burgenlandkreis, Landesweit, Online.

Die vordefinierte Regionsübersicht ist unabhängig von der Anzahl veröffentlichter Gruppen immer sichtbar, auch ohne JavaScript (dann ohne Filterfunktion und Eintragszahlen). Mit JavaScript werden die Eintragszahlen angezeigt; auch Regionen mit null Einträgen sind auswählbar. Die Übersicht ist schematisch und keine geografisch exakte Karte.

Weitere Regionsnamen erscheinen im Auswahlfeld, jedoch nicht als eigene Schaltfläche in der schematischen Regionsübersicht. Derzeit ist pro Eintrag nur eine Region möglich. `location` dient der Anzeige, nicht der Filterung. Keine privaten Adressen eintragen.

### Veranstaltungen (`events`)

```js
{
    title: "Beispiel-Furmeet",
    date: "2027-05-22",
    endDate: "2027-05-23",
    category: "Furmeet",
    location: "Magdeburg",
    organizer: "Beispielgruppe",
    age: "Ab 18 Jahren",
    description: "Ein gemeinsames Treffen. Kontakt über die Veranstaltungsseite.",
    link: "https://example.org/event"
}
```

| Feld | Bedeutung | Redaktionell erforderlich |
| --- | --- | --- |
| `title` | Name der Veranstaltung | Ja |
| `date` | Beginn im Format YYYY-MM-DD | Ja |
| `endDate` | Letzter Veranstaltungstag im selben Format; bei eintägigen Veranstaltungen weglassen | Nein |
| `category` | Frei wählbare Kategorie für den Filter | Ja |
| `location` | Freigegebener Veranstaltungsort oder Region | Ja |
| `organizer` | Name des Veranstalters | Ja |
| `age` | Eine der unten aufgeführten Altersregelungen | Ja |
| `description` | Beschreibung als Klartext, ggf. öffentlicher Kontaktweg | Ja |
| `link` | HTTPS-Adresse oder lokale Profilseite unter profiles/ | Nein, sofern ein erforderlicher Kontaktweg anderweitig angegeben ist |

Zulässige Altersregelungen:

- Ohne Altersbeschränkung
- Ab 16 Jahren
- Ab 18 Jahren
- Minderjährige nur in Begleitung einer erziehungsberechtigten Person
- Teilnahmebedingungen beim Veranstalter erfragen

Wenn Minderjährige teilnehmen dürfen, ist vor Veröffentlichung die vereinbarte schriftliche Bestätigung zur Anwesenheit pädagogisch oder für die Jugendarbeit qualifizierter Personen erforderlich. Diese Bestätigung wird nicht in der öffentlichen JavaScript-Datei gespeichert. Bei ungenauer Ortsangabe ist ein Kontaktweg erforderlich.

Termine werden nach Beginn sortiert und nach Ablauf von 14 Tagen nach dem letzten Veranstaltungstag ausgeblendet (clientseitig). Die Daten bleiben bis zur manuellen Entfernung öffentlich abrufbar.

### Unterstützer (`supporters`)

```js
{
    name: "Beispielverein e. V.",
    link: "https://example.org"
}
```

| Feld | Bedeutung | Redaktionell erforderlich |
| --- | --- | --- |
| `name` | Öffentlicher Name der juristischen Person | Ja |
| `link` | HTTPS-Adresse der Website (technisch auch lokale Profilseite möglich) | Nein |

Der Abschnitt wird bei leerem Array ausgeblendet. Logos werden aktuell noch nicht unterstützt.

### Technische Hinweise

Die Pflichtangaben oben sind redaktionelle Vorgaben, keine automatische Formularvalidierung. Das Skript prüft derzeit weder Altersregelungen noch Vollständigkeit. Links werden nur angezeigt, wenn sie mit HTTPS beginnen oder dem Muster `profiles/[a-z0-9-]+.html` entsprechen. Zusätzliche Felder wie Logo, Uhrzeit, Koordinaten oder mehrere Regionen sind derzeit nicht implementiert. Keine vertraulichen Daten in content.js speichern: Die Datei ist öffentlich abrufbar.

## Vor Veröffentlichung
- Impressum und Datenschutz einschließlich tatsächlicher Log- und Mail-Speicherfristen prüfen.
- Alle sechs Funktionspostfächer einrichten und testen.
- Regionale Fachstellen recherchieren und Links prüfen.
- Freigegebene Artworks und Unterstützerlogos ergänzen; keine privaten Standorte veröffentlichen.
- Regionenauswahl ist schematisch, keine geografisch exakte Karte.
- Individuelle Profilseiten unter profiles/ redaktionell erstellen, gemeinsame Navigation verwenden und fremden Code prüfen.
- Abgelaufene individuelle Veranstaltungsseiten manuell entfernen; die Liste blendet Termine nach 14 Tagen aus.
- Browser-, Mobil- und Barrierefreiheitstests durchführen.

Keine Vereinsabfrage oder automatische Bereitstellung.

## Gestaltungsprinzip

Öffentliche Seiten verwenden prägnante Überschriften, visuelle Module und kurze, inhaltlich notwendige Texte. Technische Funktionsbeschreibungen gehören in diese Dokumentation, nicht auf die Website. Leere Listen und Filter bleiben sichtbar; nicht befüllte redaktionelle Bereiche werden nicht mit Ankündigungstexten aufgefüllt. Rechtliche Hinweise und Veröffentlichungsvoraussetzungen bleiben erhalten.
