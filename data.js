const CATEGORIES = {"Raum, Form & Proportion": ["Flächig / Zweidimensional", "Bedeutungsperspektive (Wichtig = Groß)", "Exakte Zentralperspektive", "Anatomisch präzise / Idealisiert", "Überlängte / Verdrehte Figuren", "Geometrisch / Zersplittert", "Expressiv verzerrt / Grob", "Ungegenständlich / Abstrakt", "Ornamental / Geschwungene Linien", "Extrem reduziert / Minimalistisch"], "Licht, Farbe & Oberfläche": ["Goldgrund / Mosaik", "Starkes Hell-Dunkel (Chiaroscuro)", "Weiche Übergänge (Sfumato)", "Pastellfarben / Hell & Verspielt", "Gedeckte / Erdige Farben", "Grelle / Unnatürliche Farben", "Glatte Oberfläche / Scharfe Kontur", "Sichtbarer, lockerer Pinselstrich", "Punkte-Raster (Pointillismus / Comic)", "Farbkleckse / Action Painting", "Optische Täuschung / Flimmern"], "Motive, Thema & Wirkung": ["Rein religiös / Bibel", "Antike Mythologie & Helden", "Höfischer Prunk / Macht / Adel", "Drama, Pathos & Bewegung", "Natur, Sehnsucht & Rückenfigur", "Bürgerliche Idylle / Häuslichkeit", "Ungeschönter Alltag / Arbeit / Sozialkritik", "Licht & Flüchtiger Moment", "Traumhaft / Mystisch / Rätselhaft", "Technik, Tempo & Großstadt", "Ironie, Collage & Anti-Kunst", "Konsum, Werbung & Popkultur", "Wie ein Foto (Fotorealistisch)"]};
const EPOCHS = [
  {
    "name": "Griechisch-Römische Antike",
    "era": "antike_ma",
    "time": "ca. 800 v. Chr. – 400 n. Chr.",
    "tags": [
      "Anatomisch präzise / Idealisiert",
      "Antike Mythologie & Helden"
    ],
    "bullets": [
      "Körperideal: Athletische, harmonische Proportionen, Kontrapost (Spielbein/Standbein).",
      "Malerei: Römische Wandfresken (Pompeji) mit ersten Ansätzen von Scheinarchitektur und Tiefenwirkung.",
      "Motive: Götter, Heroen, sportliche Wettkämpfe, Porträtbüsten."
    ],
    "artists": "Phidias, Polyklet, Myron, Apelles",
    "id": "griechisch-romische-antike"
  },
  {
    "name": "Byzantinische Kunst",
    "era": "antike_ma",
    "time": "ca. 400 – 1450",
    "tags": [
      "Flächig / Zweidimensional",
      "Goldgrund / Mosaik",
      "Rein religiös / Bibel",
      "Bedeutungsperspektive (Wichtig = Groß)"
    ],
    "bullets": [
      "Stil: Streng, starr, frontal, entkörperlicht (Ikonenmalerei).",
      "Merkmale: Übergroße Augen, leuchtender Goldhintergrund, kostbare Glasmosaike.",
      "Funktion:Sakrale Bildtraditionen mit oft bewusst stilisierter Räumlichkeit."
    ],
    "artists": "Meister von San Vitale (Ravenna), Andrei Rubljow",
    "id": "byzantinische-kunst"
  },
  {
    "name": "Romanik",
    "era": "antike_ma",
    "time": "ca. 1000 – 1200",
    "tags": [
      "Flächig / Zweidimensional",
      "Bedeutungsperspektive (Wichtig = Groß)",
      "Rein religiös / Bibel"
    ],
    "bullets": [
      "Darstellung: Stark vereinfacht, dicke schwarze Konturen, blockhaft und statisch.",
      "Farbe: Klare, ungebrochene Farben ohne Licht-Schatten-Modellierung.",
      "Orte: Buchmalerei, Kirchenfresken, Glasfenster."
    ],
    "artists": "Meister der Reichenauer Schule, Hildegard von Bingen (Miniaturen)",
    "id": "romanik"
  },
  {
    "name": "Gotik",
    "era": "antike_ma",
    "time": "ca. 1200 – 1400",
    "tags": [
      "Goldgrund / Mosaik",
      "Rein religiös / Bibel",
      "Überlängte / Verdrehte Figuren"
    ],
    "bullets": [
      "Figuren: S-förmiger Schwung der Körper, zarte Gliedmaßen, fließender Faltenwurf.",
      "Entwicklung: Erste Gefühlsregungen (Schmerz, Milde) und vorsichtige Raumandeutungen (Spätgotik).",
      "Format: Flügelaltäre (Tafelmalerei), leuchtende Kirchenfenster."
    ],
    "artists": "Giotto di Bondone, Simone Martini, Stefan Lochner",
    "id": "gotik"
  },
  {
    "name": "Frührenaissance",
    "era": "neuzeit",
    "time": "ca. 1400–1490",
    "tags": [
      "Exakte Zentralperspektive",
      "Anatomisch präzise / Idealisiert",
      "Rein religiös / Bibel",
      "Antike Mythologie & Helden"
    ],
    "bullets": [
      "Raum: Geometrische Perspektive und Architektur organisieren den Bildraum.",
      "Figuren: Naturbeobachtung und antike Vorbilder prägen die Darstellung."
    ],
    "artists": "Masaccio, Sandro Botticelli, Piero della Francesca",
    "id": "fruhrenaissance"
  },
  {
    "name": "Nordische Renaissance",
    "era": "neuzeit",
    "time": "ca. 1420 – 1580",
    "tags": [
      "Exakte Zentralperspektive",
      "Glatte Oberfläche / Scharfe Kontur",
      "Rein religiös / Bibel",
      "Ungeschönter Alltag / Arbeit / Sozialkritik"
    ],
    "bullets": [
      "Detailreichtum: Mikroskopisch genaue Darstellung von Stoffen, Haaren, Spiegelungen und Pflanzen.",
      "Unterschied zu Italien: Weniger antike Idealisierung, dafür schonungsloser Realismus und Bauern-Szenen.",
      "Technik: Perfektionierung der Ölmalerei mit lasierenden Schichten."
    ],
    "artists": "Jan van Eyck, Hieronymus Bosch, Pieter Bruegel d. Ä., Hans Holbein d. J.",
    "id": "nordische-renaissance"
  },
  {
    "name": "Hochrenaissance",
    "era": "neuzeit",
    "time": "ca. 1490–1520",
    "tags": [
      "Exakte Zentralperspektive",
      "Anatomisch präzise / Idealisiert",
      "Weiche Übergänge (Sfumato)",
      "Rein religiös / Bibel",
      "Antike Mythologie & Helden"
    ],
    "bullets": [
      "Komposition: Ausgewogene Bildordnung und idealisierte Figuren.",
      "Licht: Bei Leonardo weiche Übergänge zwischen Licht und Schatten."
    ],
    "artists": "Leonardo da Vinci, Raffael, Michelangelo",
    "id": "hochrenaissance"
  },
  {
    "name": "Venezianische Renaissance",
    "era": "neuzeit",
    "time": "ca. 1500–1600",
    "tags": [
      "Anatomisch präzise / Idealisiert",
      "Weiche Übergänge (Sfumato)",
      "Antike Mythologie & Helden",
      "Sichtbarer, lockerer Pinselstrich"
    ],
    "bullets": [
      "Farbe, atmosphärisches Licht und malerische Übergänge prägen viele Werke."
    ],
    "artists": "Giorgione, Tizian, Paolo Veronese",
    "id": "venezianische-renaissance"
  },
  {
    "name": "Manierismus",
    "era": "neuzeit",
    "time": "ca. 1520 – 1600",
    "tags": [
      "Überlängte / Verdrehte Figuren",
      "Grelle / Unnatürliche Farben",
      "Drama, Pathos & Bewegung"
    ],
    "bullets": [
      "Körper: Künstlich gestreckte Hälse und Glieder, schraubenförmig gedrehte Posen (Figura serpentinata).",
      "Raum & Licht: Unruhig, gedrängt, oft sauer-künstliche Farbkombinationen und irreales Licht.",
      "Idee: Bewusster Bruch mit der ruhigen Harmonie der Hochrenaissance."
    ],
    "artists": "El Greco, Parmigianino, Jacopo da Pontormo, Giuseppe Arcimboldo",
    "id": "manierismus"
  },
  {
    "name": "Barock",
    "era": "neuzeit",
    "time": "ca. 1600 – 1730",
    "tags": [
      "Starkes Hell-Dunkel (Chiaroscuro)",
      "Drama, Pathos & Bewegung",
      "Höfischer Prunk / Macht / Adel",
      "Rein religiös / Bibel"
    ],
    "bullets": [
      "Lichtregie: Extremes Scheinwerferlicht vor tiefschwarzem Hintergrund (Tenebrismus).",
      "Dynamik: Diagonale Bildachsen, aufgewühlte Gewänder, theatralischer Höhepunkt einer Handlung.",
      "Niederlande: Zusätzlich ruhige Innenräume (Vermeer) und üppige Vanitas-Stillleben."
    ],
    "artists": "Caravaggio, Rembrandt, Peter Paul Rubens, Diego Velázquez, Jan Vermeer",
    "id": "barock"
  },
  {
    "name": "Niederländische Malerei des 17. Jahrhunderts",
    "era": "neuzeit",
    "time": "ca. 1600–1700",
    "tags": [
      "Starkes Hell-Dunkel (Chiaroscuro)",
      "Bürgerliche Idylle / Häuslichkeit",
      "Ungeschönter Alltag / Arbeit / Sozialkritik",
      "Gedeckte / Erdige Farben"
    ],
    "bullets": [
      "Genremalerei, Landschaften, Stillleben und Porträts; auch religiöse und historische Themen."
    ],
    "artists": "Johannes Vermeer, Rembrandt, Frans Hals",
    "id": "niederlandische-malerei-des-17-jahrhunderts"
  },
  {
    "name": "Rokoko",
    "era": "neuzeit",
    "time": "ca. 1730 – 1770",
    "tags": [
      "Pastellfarben / Hell & Verspielt",
      "Höfischer Prunk / Macht / Adel",
      "Ornamental / Geschwungene Linien"
    ],
    "bullets": [
      "Farbpalette: Helle Pastelltöne (Puderrosa, Himmelblau, Perlmutt, Gold).",
      "Motive: Verliebte Schäferspiele, höfische Feste im Park, Amoretten, muschelförmige Ornamente (Rocaille).",
      "Stimmung: Intim, heiter, sinnlich-verspielt, häufig auf höfische Unterhaltung ausgerichtet."
    ],
    "artists": "Jean-Honoré Fragonard, Antoine Watteau, François Boucher, Giambattista Tiepolo",
    "id": "rokoko"
  },
  {
    "name": "Klassizismus",
    "era": "19jh",
    "time": "ca. 1770 – 1840",
    "tags": [
      "Glatte Oberfläche / Scharfe Kontur",
      "Anatomisch präzise / Idealisiert",
      "Antike Mythologie & Helden"
    ],
    "bullets": [
      "Stil: Kühle Glätte, gestochen scharfe Umrisse, Vorrang der Zeichnung vor der Farbe.",
      "Aufbau: Streng symmetrisch, statisch wie ein antikes Steinrelief, sparsamer Hintergrund.",
      "Botschaft: Vernunft, Moral, Vaterlandsliebe, Heroismus."
    ],
    "artists": "Jacques-Louis David, Jean-Auguste-Dominique Ingres, Angelika Kauffmann",
    "id": "klassizismus"
  },
  {
    "name": "Romantik",
    "era": "19jh",
    "time": "ca. 1790 – 1840",
    "tags": [
      "Natur, Sehnsucht & Rückenfigur",
      "Starkes Hell-Dunkel (Chiaroscuro)",
      "Traumhaft / Mystisch / Rätselhaft"
    ],
    "bullets": [
      "Leitmotiv: Der kleine Mensch vor der überwältigenden Natur (Meer, Hochgebirge, Nebel, Mondnacht).",
      "Klassiker: Rückenfiguren, Klosterruinen, Schiffbruch, dramatische Stürme.",
      "Stimmung: Weltflucht, Melancholie, das Erhabene und Unheimliche."
    ],
    "artists": "Caspar David Friedrich, William Turner, Théodore Géricault, Eugène Delacroix",
    "id": "romantik"
  },
  {
    "name": "Akademismus",
    "era": "19jh",
    "time": "ca. 1800–1900",
    "tags": [
      "Anatomisch präzise / Idealisiert",
      "Glatte Oberfläche / Scharfe Kontur",
      "Antike Mythologie & Helden"
    ],
    "bullets": [
      "Akademische Ausbildung, sorgfältige Modellierung und klassische Bildthemen."
    ],
    "artists": "William Bouguereau, Alexandre Cabanel",
    "id": "akademismus"
  },
  {
    "name": "Biedermeier",
    "era": "19jh",
    "time": "ca. 1815 – 1848",
    "tags": [
      "Bürgerliche Idylle / Häuslichkeit",
      "Glatte Oberfläche / Scharfe Kontur",
      "Anatomisch präzise / Idealisiert"
    ],
    "bullets": [
      "Fokus: Rückzug ins Private, Familie, Wohnzimmer, Sonntagsspaziergang, kleine Gärten.",
      "Malweise: Feinmalerisch detailliert, warmes Licht, friedliche und humorvolle Details.",
      "Abgrenzung: Keine große Dramatik (anders als Romantik), keine Gesellschaftskritik (anders als Realismus)."
    ],
    "artists": "Carl Spitzweg, Ferdinand Georg Waldmüller, Georg Friedrich Kersting",
    "id": "biedermeier"
  },
  {
    "name": "Realismus",
    "era": "19jh",
    "time": "ca. 1840 – 1880",
    "tags": [
      "Ungeschönter Alltag / Arbeit / Sozialkritik",
      "Gedeckte / Erdige Farben"
    ],
    "bullets": [
      "Themen: Schwere körperliche Arbeit, Bauern, Steineklopfer, Industriearbeiter, Armut.",
      "Haltung: Wahrheitsgetreue Darstellung ohne religiöse Überhöhung oder Beschönigung.",
      "Farben: Oft dunkle, erdige Braun-, Grau- und Grüntöne."
    ],
    "artists": "Gustave Courbet, Jean-François Millet, Honoré Daumier, Adolph Menzel, Ilja Repin",
    "id": "realismus"
  },
  {
    "name": "Präraffaeliten",
    "era": "19jh",
    "time": "ab 1848 (England)",
    "tags": [
      "Glatte Oberfläche / Scharfe Kontur",
      "Traumhaft / Mystisch / Rätselhaft",
      "Ornamental / Geschwungene Linien"
    ],
    "bullets": [
      "Optik: Leuchtende, juwelenartige Farben, extrem feine Details (jedes Grasbüschel sichtbar).",
      "Figuren: Oft blasse, rothaarige Frauen mit wallendem Haar in mittelalterlichen Gewändern.",
      "Inhalt: Artus-Sage, Shakespeare (Ophelia), mittelalterliche Legenden."
    ],
    "artists": "John Everett Millais, Dante Gabriel Rossetti, John William Waterhouse",
    "id": "praraffaeliten"
  },
  {
    "name": "Impressionismus",
    "era": "19jh",
    "time": "ca. 1860 – 1900",
    "tags": [
      "Sichtbarer, lockerer Pinselstrich",
      "Licht & Flüchtiger Moment",
      "Pastellfarben / Hell & Verspielt"
    ],
    "bullets": [
      "Technik: Schnelle, kommaartige Farbtupfer nebeneinander; Umrisse lösen sich im Licht auf.",
      "Licht & Schatten: Schatten sind nicht schwarz, sondern farbig (oft bläulich/violett).",
      "Motive: Seerosen, sonnige Landschaften, Pariser Cafés, Ballett, Bahnhöfe im Dampf."
    ],
    "artists": "Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro, Berthe Morisot",
    "id": "impressionismus"
  },
  {
    "name": "Symbolismus",
    "era": "19jh",
    "time": "ca. 1880 – 1910",
    "tags": [
      "Traumhaft / Mystisch / Rätselhaft",
      "Gedeckte / Erdige Farben"
    ],
    "bullets": [
      "Inhalt: Tod, Sünde, Eros, Mythos, Rätsel, okkulte und psychologische Themen.",
      "Wirkung: Düster, feierlich, entrückt, oft mit Fabelwesen (Sphinx, Zentauren) oder Femme fatale."
    ],
    "artists": "Arnold Böcklin (Toteninsel), Odilon Redon, Gustave Moreau, Edvard Munch (Frühwerk)",
    "id": "symbolismus"
  },
  {
    "name": "Postimpressionismus",
    "era": "19jh",
    "time": "ca. 1886–1905",
    "tags": [
      "Grelle / Unnatürliche Farben",
      "Sichtbarer, lockerer Pinselstrich",
      "Expressiv verzerrt / Grob"
    ],
    "bullets": [
      "Farbe und Form werden zunehmend eigenständig und expressiv eingesetzt.",
      "Sammelbegriff für unterschiedliche individuelle Wege nach dem Impressionismus."
    ],
    "artists": "Paul Cézanne, Vincent van Gogh, Paul Gauguin",
    "id": "postimpressionismus"
  },
  {
    "name": "Neoimpressionismus / Pointillismus",
    "era": "19jh",
    "time": "ca. 1886–1905",
    "tags": [
      "Punkte-Raster (Pointillismus / Comic)",
      "Sichtbarer, lockerer Pinselstrich",
      "Licht & Flüchtiger Moment"
    ],
    "bullets": [
      "Kleine getrennte Farbpunkte oder Farbtupfen erzeugen optische Farbmischungen.",
      "Kompositionen sind häufig sorgfältig geplant."
    ],
    "artists": "Georges Seurat, Paul Signac",
    "id": "neoimpressionismus-pointillismus"
  },
  {
    "name": "Jugendstil (Art Nouveau)",
    "era": "19jh",
    "time": "ca. 1890 – 1914",
    "tags": [
      "Ornamental / Geschwungene Linien",
      "Flächig / Zweidimensional",
      "Goldgrund / Mosaik"
    ],
    "bullets": [
      "Linie: Geschwungene, pflanzliche Linien, Ranken, Wellen und florale Rahmen.",
      "Fläche: Dekorative Muster, oft Kombination aus realistischen Gesichtern und rein flächig-ornamentalen Gewändern (Gold bei Klimt)."
    ],
    "artists": "Gustav Klimt, Alfons Mucha, Aubrey Beardsley, Henri de Toulouse-Lautrec",
    "id": "jugendstil-art-nouveau"
  },
  {
    "name": "Fauvismus",
    "era": "moderne",
    "time": "ca. 1905 – 1908",
    "tags": [
      "Grelle / Unnatürliche Farben",
      "Flächig / Zweidimensional",
      "Sichtbarer, lockerer Pinselstrich"
    ],
    "bullets": [
      "Farbexplosion: Reine, leuchtende Farben direkt aus der Tube, völlig losgelöst von der Naturfarbe.",
      "Stimmung: Anders als der deutsche Expressionismus meist lebensfroh, harmonisch und dekorativ."
    ],
    "artists": "Henri Matisse, André Derain, Maurice de Vlaminck",
    "id": "fauvismus"
  },
  {
    "name": "Expressionismus",
    "era": "moderne",
    "time": "ca. 1905 – 1925",
    "tags": [
      "Expressiv verzerrt / Grob",
      "Grelle / Unnatürliche Farben",
      "Flächig / Zweidimensional",
      "Technik, Tempo & Großstadt"
    ],
    "bullets": [
      "Form: Kantig, holzschnittartig, spitze Winkel, schwarze Umrandungen, deformierte Perspektive.",
      "Farbe: Schreiende Kontraste (Blau/Gelb, Rot/Grün) als Ausdruck von Angst, Ekstase oder Großstadthektik.",
      "Gruppen: Die Brücke (roh, kantig) und Der Blaue Reiter (geistiger, lyrischer)."
    ],
    "artists": "Ernst Ludwig Kirchner, Franz Marc, Emil Nolde, August Macke, Egon Schiele",
    "id": "expressionismus"
  },
  {
    "name": "Kubismus",
    "era": "moderne",
    "time": "ca. 1907 – 1920",
    "tags": [
      "Geometrisch / Zersplittert",
      "Flächig / Zweidimensional",
      "Gedeckte / Erdige Farben"
    ],
    "bullets": [
      "Zerlegung: Motive werden in geometrische Facetten, Kanten und Kuben aufgesplittert.",
      "Multiperspektive: Vorderansicht und Profil sind gleichzeitig in einem Gesicht/Objekt zu sehen.",
      "Phasen: Analytischer Kubismus (grau/braun, kleinteilig) & Synthetischer Kubismus (bunter, flächiger, Collagen)."
    ],
    "artists": "Pablo Picasso, Georges Braque, Juan Gris, Fernand Léger",
    "id": "kubismus"
  },
  {
    "name": "Futurismus",
    "era": "moderne",
    "time": "ca. 1909 – 1940",
    "tags": [
      "Technik, Tempo & Großstadt",
      "Geometrisch / Zersplittert",
      "Drama, Pathos & Bewegung"
    ],
    "bullets": [
      "Bewegung im Bild: Mehrfachüberlagerungen (wie bei einer Langzeitbelichtung: ein rennender Hund hat 20 Beine).",
      "Motive: Rennwagen, Züge, Flugzeuge, Kraftlinien, Geschwindigkeit, Lärm der Moderne."
    ],
    "artists": "Umberto Boccioni, Giacomo Balla, Gino Severini",
    "id": "futurismus"
  },
  {
    "name": "Konstruktivismus",
    "era": "moderne",
    "time": "ab ca. 1915",
    "tags": [
      "Geometrisch / Zersplittert",
      "Ungegenständlich / Abstrakt",
      "Technik, Tempo & Großstadt"
    ],
    "bullets": [
      "Geometrische Konstruktion, Material und gesellschaftliche Funktion stehen im Vordergrund."
    ],
    "artists": "Wladimir Tatlin, Alexander Rodtschenko",
    "id": "konstruktivismus"
  },
  {
    "name": "Suprematismus",
    "era": "moderne",
    "time": "ab ca. 1915",
    "tags": [
      "Geometrisch / Zersplittert",
      "Ungegenständlich / Abstrakt",
      "Extrem reduziert / Minimalistisch"
    ],
    "bullets": [
      "Elementare geometrische Formen und ungegenständliche Kompositionen."
    ],
    "artists": "Kasimir Malewitsch",
    "id": "suprematismus"
  },
  {
    "name": "Dadaismus",
    "era": "moderne",
    "time": "ca. 1916 – 1925",
    "tags": [
      "Ironie, Collage & Anti-Kunst",
      "Technik, Tempo & Großstadt"
    ],
    "bullets": [
      "Technik: Fotomontage, Zeitungsschnipsel-Collagen, Assemblagen, Ready-mades (Alltagsobjekte als Kunst).",
      "Intention: Absurd, anarchisch, provokant, Spott über Bürgertum und Krieg."
    ],
    "artists": "Hannah Höch, Kurt Schwitters, Marcel Duchamp, Raoul Hausmann",
    "id": "dadaismus"
  },
  {
    "name": "De Stijl",
    "era": "moderne",
    "time": "ca. 1917–1931",
    "tags": [
      "Geometrisch / Zersplittert",
      "Ungegenständlich / Abstrakt",
      "Extrem reduziert / Minimalistisch"
    ],
    "bullets": [
      "Horizontale und vertikale Linien, rechte Winkel, reduzierte Farbflächen."
    ],
    "artists": "Piet Mondrian, Theo van Doesburg",
    "id": "de-stijl"
  },
  {
    "name": "Neue Sachlichkeit",
    "era": "moderne",
    "time": "ca. 1918 – 1933",
    "tags": [
      "Glatte Oberfläche / Scharfe Kontur",
      "Ungeschönter Alltag / Arbeit / Sozialkritik"
    ],
    "bullets": [
      "Stil: Eiskalte, gestochen scharfe Präzision ohne sichtbaren Pinselstrich, grelles Ausleuchten.",
      "Motive: Nüchterne Großstadt-Porträts, Kriegsversehrte, Nachtleben der 1920er, kühle Technik-Darstellungen."
    ],
    "artists": "Otto Dix, Christian Schad, George Grosz, Tamara de Lempicka",
    "id": "neue-sachlichkeit"
  },
  {
    "name": "Bauhaus",
    "era": "moderne",
    "time": "1919–1933",
    "tags": [
      "Geometrisch / Zersplittert",
      "Ungegenständlich / Abstrakt",
      "Extrem reduziert / Minimalistisch"
    ],
    "bullets": [
      "Verbindung von Kunst, Handwerk und Gestaltung; unterschiedliche Malereitraditionen."
    ],
    "artists": "Paul Klee, Wassily Kandinsky, Josef Albers",
    "id": "bauhaus"
  },
  {
    "name": "Surrealismus",
    "era": "moderne",
    "time": "ab ca. 1924",
    "tags": [
      "Traumhaft / Mystisch / Rätselhaft",
      "Glatte Oberfläche / Scharfe Kontur",
      "Exakte Zentralperspektive"
    ],
    "bullets": [
      "Prinzip: Verfremdung und unlogische Kombination realer Dinge in weiten, traumartigen Räumen.",
      "Malweise: Häufig altmeisterlich-glatt und illusionistisch gemalt, aber mit absurdem Inhalt."
    ],
    "artists": "Salvador Dalí, René Magritte, Max Ernst, Joan Miró, Frida Kahlo",
    "id": "surrealismus"
  },
  {
    "name": "Abstrakter Expressionismus",
    "era": "nachkrieg",
    "time": "ca. 1940er–1960er",
    "tags": [
      "Ungegenständlich / Abstrakt",
      "Farbkleckse / Action Painting",
      "Sichtbarer, lockerer Pinselstrich"
    ],
    "bullets": [
      "Gestische Malerei und Farbflächenmalerei bilden unterschiedliche Ansätze."
    ],
    "artists": "Jackson Pollock, Mark Rothko, Willem de Kooning",
    "id": "abstrakter-expressionismus"
  },
  {
    "name": "Informel",
    "era": "nachkrieg",
    "time": "ca. 1940er–1960er",
    "tags": [
      "Ungegenständlich / Abstrakt",
      "Farbkleckse / Action Painting",
      "Expressiv verzerrt / Grob"
    ],
    "bullets": [
      "Spontane Gesten, Materialspuren und offene Bildstrukturen."
    ],
    "artists": "Jean Fautrier, Wols, Hans Hartung",
    "id": "informel"
  },
  {
    "name": "Pop Art",
    "era": "nachkrieg",
    "time": "ab ca. 1955",
    "tags": [
      "Konsum, Werbung & Popkultur",
      "Punkte-Raster (Pointillismus / Comic)",
      "Grelle / Unnatürliche Farben",
      "Flächig / Zweidimensional"
    ],
    "bullets": [
      "Motive: Comics, Sprechblasen, Suppendosen, Cola-Flaschen, Filmstars, Werbeästhetik.",
      "Optik: Knallbunt, Siebdruck-Look, schwarze Comic-Konturen und Ben-Day-Dots (Druckpunkte)."
    ],
    "artists": "Andy Warhol, Roy Lichtenstein, David Hockney, Claes Oldenburg",
    "id": "pop-art"
  },
  {
    "name": "Op-Art",
    "era": "nachkrieg",
    "time": "ab ca. 1960",
    "tags": [
      "Optische Täuschung / Flimmern",
      "Geometrisch / Zersplittert",
      "Ungegenständlich / Abstrakt"
    ],
    "bullets": [
      "Geometrische Muster erzeugen scheinbare Bewegung oder räumliche Effekte."
    ],
    "artists": "Bridget Riley, Victor Vasarely",
    "id": "op-art"
  },
  {
    "name": "Minimalismus",
    "era": "nachkrieg",
    "time": "ab ca. 1960",
    "tags": [
      "Extrem reduziert / Minimalistisch",
      "Ungegenständlich / Abstrakt",
      "Geometrisch / Zersplittert"
    ],
    "bullets": [
      "Reduktion auf elementare Formen und serielle Strukturen."
    ],
    "artists": "Donald Judd, Agnes Martin, Frank Stella",
    "id": "minimalismus"
  },
  {
    "name": "Konzeptkunst",
    "era": "nachkrieg",
    "time": "ab ca. 1960",
    "tags": [
      "Extrem reduziert / Minimalistisch"
    ],
    "bullets": [
      "Die Idee des Werks ist zentral; reine visuelle Stilbestimmung ist hier nur begrenzt geeignet."
    ],
    "artists": "Joseph Kosuth, Sol LeWitt",
    "id": "konzeptkunst"
  },
  {
    "name": "Fotorealismus",
    "era": "nachkrieg",
    "time": "ab ca. 1965",
    "tags": [
      "Wie ein Foto (Fotorealistisch)",
      "Glatte Oberfläche / Scharfe Kontur",
      "Konsum, Werbung & Popkultur"
    ],
    "bullets": [
      "Fotografische Vorlagen und detailgenaue Wiedergabe alltäglicher Szenen."
    ],
    "artists": "Richard Estes, Ralph Goings, Chuck Close",
    "id": "fotorealismus"
  },
  {
    "name": "Hyperrealismus",
    "era": "nachkrieg",
    "time": "ab ca. 1970",
    "tags": [
      "Wie ein Foto (Fotorealistisch)",
      "Glatte Oberfläche / Scharfe Kontur"
    ],
    "bullets": [
      "Extrem detailreiche, teils gegenüber der Vorlage gesteigerte Wirklichkeitsillusion."
    ],
    "artists": "Ron Mueck, Denis Peterson",
    "id": "hyperrealismus"
  }
];
