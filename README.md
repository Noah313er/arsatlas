# ArsAtlas 1.0.2 – Digitaler Kunstführer

Erste lokale, statische PWA-Fassung auf Grundlage der ursprünglichen HTML-Enzyklopädie. Kein Server, keine API-Schlüssel, keine externen Bibliotheken oder Laufzeitabhängigkeiten.

## Veröffentlichung auf GitHub Pages

1. ZIP entpacken. GitHub-Repository `arsatlas` erstellen (bei GitHub Free öffentlich).
2. Alle Dateien **aus** dem Ordner ArsAtlas bzw. aus dem Wurzelverzeichnis des ZIP hochladen, nicht in einen zusätzlichen Unterordner. Die `index.html` muss im Repository-Hauptverzeichnis liegen. Änderungen committen.
3. Repository → Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → Folder: / (root) → Save.
4. Warten, bis GitHub die HTTPS-Adresse anzeigt. Öffnen und einmal vollständig laden.
5. Auf dem iPhone/iPad die Seite in Safari öffnen → Teilen → Zum Home-Bildschirm. Auf einem unterstützten Mac Safari → Ablage → Zum Dock hinzufügen.

Offizielle Anleitung: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Lokaler Test

Im App-Ordner im Terminal: `python3 -m http.server 8000 --bind 127.0.0.1`. Unter http://localhost:8000 öffnen. Die PWA-Offline-Funktion setzt HTTPS oder localhost voraus; beim Doppelklick auf die HTML-Datei steht sie nicht zuverlässig zur Verfügung.

## Datenschutz

Nur die App und ihre kunsthistorischen Daten werden veröffentlicht. Favoriten, Notizen und Bestimmungen werden über localStorage im Browserprofil gespeichert, ohne Datenübertragung durch die App. Keine Analysedienste und keine externen Ressourcen. Statische Website-Aufrufe können beim Hostingdienst protokolliert werden. Backups enthalten private Daten im Klartext: **nicht auf GitHub hochladen**. Bei Datenlöschung oder Gerätewechsel ist ein manuelles Backup erforderlich. Auf derselben Website-Origin können andere Skripte auf localStorage zugreifen; ein eigener Hostname ist für besonders sensible Daten zu bevorzugen.

## Bestimmung

Ein Merkmal erhält das Gewicht 1 + ln((N+1)/(H+1)), wobei N die Zahl aller Kunstströmungen und H deren Häufigkeit für das Merkmal ist. Der Wert pro Strömung ist die Summe der Gewichte der zutreffenden ausgewählten Merkmale geteilt durch die Summe aller ausgewählten Gewichte. Es handelt sich nicht um Wahrscheinlichkeiten. Seltenheit im Datenbestand ist nur ein heuristischer Proxy diagnostischer Aussagekraft. Fehlende Tag-Zuordnungen werden nicht als sichere Widersprüche gewertet. Die Datenbank ist redaktionell vorläufig und nicht fachwissenschaftlich vollständig validiert.

## Version und Grenzen

42 Kunstströmungen, 34 Merkmale, Suche, chronologische Liste, Vergleich bis zu drei Strömungen, lokale Sammlung, Backup-Import/-Export, Dunkelmodus. Die drei Kategorien dienen auch zur geführten Bestimmung. Die Zeitleiste ist zunächst eine chronologische Liste, kein grafisch maßstabsgerechter Zeitstrahl. Gemäldeabbildungen, eigenständige Künstler- und Werkprofile, vollständige Fachquellen und KI-Bilderkennung folgen in späteren Phasen. Der Offline-Cache enthält nur die App-Dateien. Bei einer Änderung der App-Dateien in einer späteren Version muss die Versionsnummer in `cacheName` im Service Worker erhöht werden. HTML, Skripte und Styles werden gemeinsam aus dem Cache derselben Version geladen. Neue Versionen werden aktiviert, sobald alle Fenster und Tabs der bisherigen Version geschlossen sind.
