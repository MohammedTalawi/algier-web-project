# Algier – Die Hauptstadt Algeriens

Dieses Projekt entstand im Rahmen des Moduls Internet-Technologie im Bachelorstudiengang IT-Sicherheit an der Berliner Hochschule für Technik (BHT).

Die Webseite stellt die Stadt Algier vor und informiert über ihre Geschichte, Kultur und Sehenswürdigkeiten. Ziel des Projekts war es, die Grundlagen der Webentwicklung praktisch anzuwenden und ein interaktives Formular mit serverseitiger Datenverarbeitung umzusetzen.

## Funktionen

- Informationsseite mit Navigation, Bildern und einer Datentabelle
- Responsives Layout mit CSS Grid, Flexbox und Media Queries
- Dynamischer Bildwechsel und DOM-Manipulation mit JavaScript
- Verarbeitung von Maus- und Tastaturereignissen
- Feedbackformular mit clientseitiger Validierung und individuellen Fehlermeldungen
- Übermittlung der Formulardaten per HTTP POST an PHP
- Speicherung der Angaben mit Zeitstempel in einer Textdatei

## Technologien

| Technologie | Verwendung |
| --- | --- |
| HTML5 | Struktur und Formular |
| CSS3 | Layout und Gestaltung |
| JavaScript | Interaktionen und Formularvalidierung |
| PHP | Serverseitige Verarbeitung und Speicherung |

## Projektstruktur

```text
algier-projekt/
├── index.html
├── formular.html
├── datenverarbeitung.php
├── README.md
└── assets/
    ├── images/
    │   ├── algier1.jpg
    │   ├── algier2.jpg
    │   ├── algier3.jpg
    │   ├── algier4.jpg
    │   └── algier5.jpg
    ├── scripts/
    │   └── script.js
    └── styles/
        └── styles.css
```

## Lokal ausführen

Voraussetzungen: PHP 8.x und ein moderner Webbrowser. Eine Datenbank wird nicht benötigt.

1. Das Projekt herunterladen und gegebenenfalls entpacken.
2. Im Terminal in den Ordner `algier-projekt` wechseln.
3. Den lokalen PHP-Entwicklungsserver starten:

   ```bash
   php -S localhost:8000
   ```

4. Im Browser `http://localhost:8000` aufrufen.

## Formular testen

1. Auf der Hauptseite auf „Zum Formular“ klicken.
2. Das Formular mit fiktiven Testdaten ausfüllen und absenden.
3. PHP verarbeitet die Angaben und speichert sie in `anwender_angaben.txt`. Die Datei wird automatisch erstellt, sofern der Projektordner beschreibbar ist.
4. Bei regulärer Verarbeitung wird eine Bestätigungsseite angezeigt.

## Aktueller Stand

Das Projekt ist eine lokale Lernanwendung. Die Formularübermittlung erfolgt über einen normalen POST-Request. Eine zusätzliche AJAX-Funktion ist vorbereitet, wird derzeit aber nicht aufgerufen.

Vor einem öffentlichen Einsatz müssen die serverseitige Eingabevalidierung, die Fehlerbehandlung und der Schutz gespeicherter personenbezogener Daten ergänzt werden. Die Datei `anwender_angaben.txt` sollte nicht veröffentlicht oder in ein Git-Repository aufgenommen werden.

## Autor

**Mohammed Talawi**  
B.Sc. IT-Sicherheit – Berliner Hochschule für Technik (BHT)  
Modul Internet-Technologie
