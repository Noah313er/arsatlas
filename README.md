# ArsAtlas 1.3.0 – Digitaler Kunstführer

Statische PWA auf Grundlage der ursprünglichen HTML-Enzyklopädie. Kein Backend, keine API-Schlüssel und keine externen Bibliotheken.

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

Nur die App und ihre kunsthistorischen Daten werden veröffentlicht. Favoriten, Profilnotizen und Bestimmungen bleiben in localStorage. Galerie-Bilder, Bildnotizen und Zuordnungen bleiben in IndexedDB desselben Browsers oder derselben installierten Web-App. Die App überträgt diese Inhalte nicht. Das Backup unter „Sammlung“ sichert Favoriten, Profilnotizen und Bestimmungen. Galerieeinträge sind darin nicht enthalten. Statische Website-Aufrufe können beim Hostingdienst protokolliert werden. Backups enthalten private Daten im Klartext und sind zur privaten Ablage bestimmt.

## Zeitstrahl und Galerie

Der Zeitstrahl zeigt alle 42 Kunstströmungen auf fünf jeweils eigenen Zeitskalen. Zeiträume sind ungefähr. Pfeile markieren Strömungen ohne festes Enddatum im Datensatz. Ausgewählte Werke und ihre Quellen stehen unter dem jeweiligen Zeitabschnitt sowie im passenden Profil.

Gemeinfreie Werkabbildungen stammen aus der Open-Access-Sammlung des Metropolitan Museum of Art und von Wikimedia Commons. Die Werktafeln verlinken die Quellen. Bei Werken ohne lokale Abbildung führt „Online ansehen“ zur Museumsseite.

„Meine Galerie“ gruppiert Einträge nach Ausstellungsort und Datum. Fehlt eine der beiden Angaben, erscheint der Eintrag unter „Ohne Museumsbesuch“. Du kannst auch ohne Foto und Titel speichern und später alles über „Bearbeiten“ ergänzen. Ein Foto mit zugewiesener Kunstströmung erscheint zusätzlich im passenden Profil. Die App speichert eine JPEG-Kopie mit maximal 1800 Pixeln Kantenlänge. Die Originaldatei bleibt bei dir.

Unter „Bestimmen“ öffnet „Foto zuordnen“ auf einem Treffer dasselbe Formular mit der passenden Kunstströmung vorausgewählt. Über „Foto in Galerie speichern“ kannst du unabhängig von den Treffern selbst eine Kunstströmung wählen. Nach dem Speichern ist das Foto in der Galerie und im zugeordneten Profil verfügbar.

## Bestimmung

Ein Merkmal erhält das Gewicht 1 + ln((N+1)/(H+1)), wobei N die Zahl aller Kunstströmungen und H deren Häufigkeit für das Merkmal ist. Der Wert pro Strömung ist die Summe der Gewichte der zutreffenden ausgewählten Merkmale geteilt durch die Summe aller ausgewählten Gewichte. Es handelt sich nicht um Wahrscheinlichkeiten. Seltenheit im Datenbestand ist nur ein heuristischer Proxy diagnostischer Aussagekraft. Fehlende Tag-Zuordnungen werden nicht als sichere Widersprüche gewertet. Die Datenbank ist redaktionell vorläufig und nicht fachwissenschaftlich vollständig validiert.

## Version und Grenzen

42 Kunstströmungen, 34 Merkmale, Suche, chronologische Liste, grafischer Zeitstrahl, Vergleich bis zu drei Strömungen, lokale Sammlung und Galerie, Sammlungsbackup und Dunkelmodus. Der Offline-Cache enthält die App-Dateien und die eingebetteten Werkabbildungen. Bei Änderungen der App-Dateien muss `release` im Service Worker erhöht werden. Version 1.1.1 aktiviert sich nach dem vollständigen Download direkt, damit ältere Ansichten beim nächsten Laden die neue App erhalten. Danach zeigt die App verfügbare Updates mit „Neu laden“ an. Ohne Eingriff aktiviert der Browser ein vorbereitetes Update, sobald keine ältere Ansicht mehr geöffnet ist.
