# Projektkontext: Portierung der Flash-Website

Diese Datei bei wesentlichen Entscheidungen, Befunden und Arbeitsschritten
fortschreiben. Sie beschreibt die Portierung und ihre bekannten Abweichungen
vom Original.

## Ziel und Rahmen

- Die Flash-Künstlerwebsite zunächst möglichst originalgetreu mit modernen
  Webtechnologien nachbilden. Besonders wichtig ist ihr handgemachter,
  organischer Charakter.
- Basis: Bühne von intern 1000 × 590 Pixeln, ohne responsives Redesign.
  Sie wird proportional auf höchstens 85 % der Fensterbreite und 95 % der
  Fensterhöhe skaliert und zentriert. Bei Geräten mit primärer Touch-Bedienung
  im Hochformat wird die Ansicht seitlich als Querformat dargestellt; eine
  separate Hochformatansicht gibt es nicht.
- Die ursprünglichen Filme haben 1000 × 590 Pixel; die ursprüngliche Einbettung
  nutzte 100 % × 100 % und Flash `Stage.scaleMode = "noScale"`. Die feste Bühne
  ist eine bewusste Vereinfachung für den ersten Prototyp.
- Das Originalarchiv liegt unter `~/Documents/Archiv/Sites/OpaBern2008` und
  bleibt unverändert. Dort liegen AS2-Quelltexte, FLAs, SWFs, XML und Bilder.

## Lokale Arbeitsstände

- Die Website-Quelldateien liegen weiterhin in `prototype/`. Mit
  `node build.js` wird `dist/` erzeugt; über einen lokalen HTTP-Server kann
  der Build getestet werden. Anleitung und Testbefehl stehen in der
  [README](prototype/README.md).
- [Website auf GitHub Pages](https://nicolasruh.github.io/HelmutLechner/):
  `.github/workflows/pages.yml` testet und baut die Quelldateien und
  veröffentlicht `dist/` bei Pushes auf `main`.
- Der Build erzeugt statische Verzeichnisse für alle Seiten und Einzelbilder,
  damit saubere Pfade direkt und ohne serverseitige Rewrites funktionieren.
  Die Startseite liegt an der Projektwurzel. JavaScript normalisiert alte
  `#/`-Links und `index.html` auf die neuen Adressen und übernimmt die
  Navigation samt Browser-History.
- Ein Symbol auf der Startseite schaltet per Browser-Fullscreen-API den
  Vollbildmodus ein und aus. Escape beendet ihn ebenfalls; bei fehlender
  Unterstützung oder einem Fehler erscheint ein Hinweis.
- Statische Seitenbilder werden erst beim Aufruf des jeweiligen Bereichs
  geladen. Automatische Diashow-Schritte ersetzen den History-Eintrag;
  manuelle Bildwechsel bleiben einzeln über die Browser-History erreichbar.
  Beim Tastatureinstieg in den Bildbetrachter folgt der Fokus dem gewählten
  Stapelbild und kehrt zur ursprünglichen Galerieauswahl zurück. Der Stapel
  hat nur einen Tab-Stopp und wird mit den Pfeiltasten bedient.
  Build und Browserinteraktionen werden mit `npm test` geprüft.
- [Ruffle-Vorschau](ruffle-preview/README.md): lokale Vergleichsversion des
  Originals, nach Anleitung mit `python3 server.py` starten. Ruffle ist eine
  hilfreiche Referenz, aber nicht notwendigerweise exakt wie Flash Player.
- [Ruffle-Referenzbilder](screenshots/ruffle/): Aufnahmen der Startseite
  und Hover-/Navigationszustände sowie von Malerei, Leinwand, Bildbetrachter
  und den Hauptseiten Zur Person, Grafik und Plastik.
  Sie zeigen jeweils die 1000 × 590 grosse Bühne als PNG mit 2× Auflösung.
  `03-startseite-navigation.png` wurde beim Menüabgleich mit geöffnetem
  Malerei-Menü neu aufgenommen.
- [Filter-Testseite](../ShaderFilter/index.html): separates Experiment mit
  SVG-Displacement im benachbarten Ordner `ShaderFilter`, nicht die portierte
  Website. Die Portierung, Ruffle-Vorschau und Referenzbilder liegen zusammen
  im Ordner `HelmutLechner`.
- Nach der Aufräumaktion ist `HelmutLechner` der Arbeitsordner dieses Chats.
  `ShaderFilter` enthält nur noch das Vorexperiment. Das Projekt liegt in
  einem öffentlichen GitHub-Repository; die Freigabe zur Veröffentlichung der
  enthaltenen Assets wurde bestätigt. Die installierte Ruffle-Abhängigkeit
  unter `ruffle-preview/node_modules/` wird nicht versioniert und kann anhand
  der Paketdateien wieder installiert werden; das Flash-Originalarchiv bleibt
  ausserhalb des Ordners.

## Erkenntnisse über das Original

- Die Introtexte auf Startseite und Malerei sind Flash-Textobjekte mit
  eingebetteten Schriftumrissen; beim Starttext nennt der Flash-Report
  **Traveling _Typewriter Fett**. Die Schrift selbst trägt wesentlich zum
  unregelmässigen Eindruck bei. Der untersuchte Startseiten-Code sättigt den
  Text bei Hover mit einem `ColorMatrixFilter` ab; ein Displacement für diesen
  Text ist dort nicht erkennbar. Das exportierte Textsymbol enthält zusätzlich
  einen grafischen Filter. Das schliesst andere Effekte andernorts nicht aus.
- `classes/perlinDistort.as` verwendet Perlin Noise und einen
  `DisplacementMapFilter`; `classes/NRmenu.as` setzt ihn für Menüelemente ein.
  `classes/raggedUnderscore.as` zeichnet unregelmässige Unterstreichungen als
  Kurven. Der organische Stil entsteht also nicht überall durch dieselbe Technik.
- `classes/perlinMenuBgr.as` erzeugt die unregelmässige Unterkante des
  Menü-Hintergrunds aus Perlin Noise. Für den Untermenü-Balgen verwendet
  `NRmenu.as` das Bitmap-Symbol `raggedbg` und eine zusätzliche Verzerrung;
  die Menüpunkte erhalten breite, unscharfe `DropShadowFilter` als
  Kontrasthilfe. Die Menüschrift heisst laut `Main Report.txt` `PragRoman`.
- `XML/menu.xml` definiert die seitenabhängigen Vorder- und Hintergrundfarben.
  Der Flash-Hauptfilm verwendet für den Bildbetrachter dagegen einen weissen
  Hintergrund mit zufälliger dunkler Vordergrundfarbe.
- Die unregelmässigen Kachelrahmen und Schriftzüge sind in den SWFs als
  Vektorformen vorhanden. Die Bildbetrachter-Leiste mit Linie und Symbolen
  ist als PNG in `Viewer.swf` eingebettet; der Galerie-Schieber liegt als
  `images/More/Scroller1.png` im Archiv.
- Die Galerie `XML/Leinwand.xml` enthält 37 Bilder. Die Reihenfolge
  `Leinwand020.jpg` vor `Leinwand019.jpg` entspricht dem Original.
- Die Malerei-Galerien sind jeweils eigenständig gestaltet; die Detailansicht
  der Bilder ist dagegen gemeinsam. `XML/menu.xml` ordnet ihnen eigene Filme
  zu: Abstrakta `Abstracta.swf`, Akt `Akt.swf`, Miniaturen `iTunes1.swf` und
  Figurative `valle.swf`.
- Figurative enthält 56 Bilder in der Reihenfolge von `XML/Figurative.xml`.
  Nach dem Laden sind zwei horizontale Reihen sichtbar; die zunächst wenigen
  Bilder in Ruffle waren ein Ladezustand, kein aufklappender Streifen. Bei Hover
  vergrössert sich das Bild auf das 1,5-Fache und erhält ein weisses Leuchten.
  Ein Figurenschieber und unsichtbare Randzonen bewegen die Galerie horizontal.
  Das Original verteilt die Bilder nach Breite auf die jeweils kürzere Reihe
  und variiert ihre Grösse und Höhe; die exakte Anordnung ist nicht bei jedem
  Aufruf gleich.
- Abstrakta enthält 42 Bilder gemäss `XML/Abstrakta.xml`: zwei vertikal
  scrollende Spalten, wobei jedes Bild mit 80 Pixeln Breite in der jeweils
  kürzeren Spalte angeordnet wird. Hover vergrössert das Bild auf das
  1,3-Fache ohne zusätzlichen Schatten. Ein gesichtsförmiger Schieber liegt
  zwischen den Spalten; unsichtbare Randzonen, Mausrad und Tastatur scrollen.
- Akt verwendet eine feste Collage mit 15 Trefferflächen und Bildern gemäss
  `XML/Akte.xml`. Bei Hover wird die gesamte Collage mit einer vom jeweiligen
  Bild abhängigen Farbe überblendet; das ausgewählte Bild bleibt unverfärbt
  und erhält einen schwarzen Rahmen. Die Färbung wird im Original über
  zehn Frames ein- und ausgeblendet.
- Miniaturen enthält 72 Bilder gemäss `XML/Miniaturen.xml` in einer
  horizontalen, perspektivisch gefächerten Reihe auf `tuschengal2.jpg`.
  Bei Hover richtet sich das jeweilige Bild frontal aus, erhält einen schwarzen
  Rand und weisses Leuchten; die anderen Bilder kippen nach links bzw. rechts.
  Die Auswahl bleibt beim Verlassen des Bildes bestehen. Ein Blumenschieber,
  unsichtbare Randzonen, Mausrad und Tastatur bewegen die Reihe horizontal.
  Das Original variiert die Bildhöhen leicht mit zufälligem Perlin Noise.
- Tusche zeigt 45 Bilder gemäss `XML/Tusche.xml` in einem 9×5-Raster auf
  `zweifigu3.jpg`. Bei Hover vergrössert sich die jeweilige Rasterzelle
  bildabhängig; die ganze Zeile und Spalte wachsen, die übrigen Zellen
  verkleinern sich. Die Bilder sind schwarz gerahmt und leicht versetzt.
  Beim Verlassen des Rasters kehrt es zur Ausgangsform zurück.
- Kreide zeigt 28 Bilder gemäss `XML/Kreide.xml` in vier Reihen zu sieben
  quadratischen, schwarz gerahmten Ausschnitten auf `iPod.jpg`. Bei Hover
  entfällt die Maske des gewählten Bildes und sein vollständiges Vorschaubild
  erscheint; die Umgebung wird durch eine weisse Überblendung aufgehellt.
- Studien zeigt 28 Bilder gemäss `XML/Studien.xml` als überlagerte Collage
  auf `AktBG.jpg`. Die Vorschauen sind unterschiedlich positioniert, skaliert
  und durch bildabhängige Schwellenwerte teilweise freigestellt. Bei Hover
  wachsen sie auf Originalgrösse, treten nach vorne und werden vollständig
  sichtbar; ihre Position wird dabei innerhalb der Bühne gehalten.
- Portraits zeigt 17 Bilder gemäss `XML/Portraits.xml` als feste, überlappende
  Collage auf `Portraits.jpg`. Die Vorschaubilder sind durch Perlin Noise
  individuell verformt. Bei Hover glättet sich das gewählte Bild, tritt nach
  vorne und erhält einen dunklen Schatten; beim Verlassen verformt es sich
  wieder.
- Drucke zeigt 73 Bilder gemäss `XML/Drucke.xml` auf `blaue-steige3.jpg` als
  diagonal angeordnete, perspektivisch gestaffelte Reihe. Bei Hover klappt das
  gewählte Bild nach vorne; ein Figurenschieber, Randzonen, Mausrad und
  Tastatur bewegen die Reihe. Die XML-Reihenfolge setzt nach Druck043 mit
  Druck056–073 fort und endet mit Druck044–055.
- Figuren zeigt 14 transparente Skulpturen gemäss `XML/Figuren.xml` auf
  schwarzem Hintergrund. Mausbewegung verändert den Blickpunkt; bei Hover
  bewegt sich die gewählte Figur zum Zeiger und leuchtet weiss. Das Mausrad
  verändert die Tiefe und blendet Figuren vor dem Blickpunkt aus.
- Skulpturen zeigt 19 transparente Werke gemäss `XML/Skulpturen.xml` als
  feste Collage auf `skulpturen.jpg`. Bei Hover erscheint links eine grössere
  Vorschau; ein Klick öffnet den gemeinsamen Bildbetrachter.
- Relief zeigt 13 Werke gemäss `XML/Relief.xml` in einer festen Wandcollage
  auf `relief.jpg`. Beim Überfahren bleibt das gewählte Werk durch eine
  bildspezifische Maske klar, während die Umgebung pixelbasiert verfremdet
  wird. Ein Klick öffnet den Bildbetrachter.
- Fundgrube verteilt 51 Bilder gemäss `XML/Fundgrube.xml` zufällig auf
  weissem Grund. Die Titelkarte bewegt sich in die Collage und verdrängt
  benachbarte Bilder. Hover vergrössert das Bild; ein Klick auf die Karte
  mischt die Collage neu.
- Home = Zuhause kombiniert einen vertikal scrollenden Text mit einem festen
  Mosaik aus zehn Bildern gemäss `XML/HomeZuhause.xml`. Bei Hover erscheint
  das jeweilige Bild mittig in Originalgrösse auf einem abgedunkelten
  Textbereich; ein Klick öffnet den gemeinsamen Bildbetrachter.
- IN MEMORIAM verwendet ein einzelnes Hintergrundbild, Ausstellungen eine
  statische Ansicht. Kontakt zeigt Texte und ein Briefsymbol; auf das
  Gästebuch wird auf ausdrücklichen Wunsch verzichtet.
- Der Katalog verwendet die vier Seiten aus `XML/pages.xml`. Das Original
  zeigt zunächst eine rechte Seite, dann eine Doppelseite und zuletzt eine
  linke Seite. Blättern erfolgt durch Ziehen an der Ecke; eine Lupe zeigt bei
  Mausbewegung einen vergrösserten Ausschnitt.

## Aktuelle Website und Asset-Abgleich

- Umgesetzt: die vier Hauptseiten Zur Person, Malerei, Grafik und Plastik,
  alle fünf Unterseiten von Zur Person sowie Leinwand, Figurative, Abstrakta,
  Akt, Miniaturen, Tusche, Kreide, Studien, Portraits, Drucke, Figuren,
  Skulpturen, Relief und Fundgrube mit gemeinsamem Bildbetrachter, Navigation
  zurück und per Browser-History. Das Gästebuch und entsprechende Verweise
  entfallen bewusst.
- Ein zwischenzeitlicher Versuch für die vier übrigen Malerei-Galerien wurde
  verworfen und der Prototyp auf den zuletzt gepushten Stand zurückgesetzt;
  Figurative, Abstrakta und Akt wurden anschliessend einzeln neu umgesetzt.
- Bereits für diese Ansichten genutzte Originale: Hintergrundbilder,
  Kachelbilder, Startseiten-Symbole, Galerie-Bilder und Thumbnails. Zusätzlich
  wurden aus den SWFs die Kachelrahmen, Kachel-Schriftzüge, Introtexte und
  Startseiten-Infotafeln als SVG sowie die Bildbetrachter-Leiste als PNG
  übernommen; der Galerie-Schieber wurde aus dem Archiv kopiert. Sie liegen
  zusammen mit weiteren verwendeten Originalen in `prototype/assets/`.
- Die übernommenen Schriftzüge und Introtexte sind feste grafische Umrisse,
  keine installierte oder wiederverwendbare Webschrift. Für Screenreader gibt
  es parallel HTML-Text; der sichtbare Text ist nicht auswählbar. Nutzungsrechte
  für Bilder und Schriften vor einer Veröffentlichung prüfen.
- Galerie-Schieber, Mausrad und Tastatur bewegen die Galerie. Im Bildbetrachter
  funktionieren vorheriges/nächstes Bild, Zurück und Diashow: wie im geprüften
  Originalcode beim Start sofort ein Bild weiter, danach alle sechs Sekunden;
  beim Verlassen wird der Timer beendet.
- In der Leinwand-Galerie bewegen Hover über den seitlichen Pfeilen und die
  linken/rechten Pfeiltasten die Galerie kontinuierlich; ein kurzer Tastendruck
  bewegt sie ebenfalls. Der Schieber behält seine eigene Tastaturbedienung.
  Bei Hover oder Tastaturfokus pendelt ein Thumbnail leicht, während die
  gebogene Schnur am oberen Punkt fixiert und am Bild befestigt bleibt. Bei
  reduzierter Bewegung ist das Pendeln deaktiviert. Ausschlag und
  Geschwindigkeit wurden auf Rückmeldung erneut moderat erhöht.
- Figurative verwendet den Originalhintergrund, die Originalbilder und die
  Figurenschieber-Grafik mit aus dem Film exportierter Maske. Die Vorschauen
  werden beim Laden in zwei Reihen angeordnet und bei Hover oder Tastaturfokus
  vergrössert und weiss hervorgehoben. Auf Rückmeldung wurden die Reihen um
  25 Bühnenpixel nach unten versetzt und der Hover-Effekt verstärkt.
  Rand-Hover, Mausrad, Pfeiltasten und
  Schieber bewegen die Galerie; nach Rückkehr bleibt ihre Position erhalten.
  Der gemeinsame Bildbetrachter wird mit dem jeweiligen Bildsatz befüllt;
  sein Stapelabstand passt sich an 56 statt 37 Bilder an.
- Abstrakta nutzt den Originalhintergrund und die aus dem Film exportierte
  Schiebergrafik. Die Vorschaubilder werden entsprechend dem Original in
  zwei Spalten verteilt und bei Hover oder Fokus vergrössert. Der Schieber,
  Rand-Hover, Mausrad und Tastatur bewegen die Galerie vertikal; die Position
  bleibt bei Rückkehr aus dem gemeinsamen Bildbetrachter erhalten.
- Akt verwendet die aus dem Film exportierte Collage und die dort definierten
  Trefferflächen, Rahmen und 15 Hover-Farben. Bei Hover oder Tastaturfokus
  bleibt der gewählte Ausschnitt unverfärbt; die übrige Collage wird
  eingefärbt. Die Überblendung ist mit CSS angenähert und entfällt bei
  reduzierter Bewegung. Ein Klick öffnet das zugehörige Bild im gemeinsamen
  Bildbetrachter.
- Miniaturen verwendet den Originalhintergrund, alle 72 Bilder und den aus dem
  Film exportierten Blumenschieber. Perspektivische CSS-Transformationen
  bilden die gefächerte Reihe und die Hover-/Fokusauswahl nach. Schieber,
  Randzonen, Mausrad und Tastatur bewegen die Galerie; bei Rückkehr aus dem
  gemeinsamen Bildbetrachter bleibt ihre Position erhalten. Die vertikale
  Variation der Bildreihe wurde auf Rückmeldung deutlich reduziert.
- Tusche verwendet die Originalbilder und den Originalhintergrund. Hover
  und Tastaturfokus verändern das Raster nach den Abmessungen des gewählten
  Vorschaubildes; Klick öffnet den gemeinsamen Bildbetrachter. Die zufälligen
  Perlin-Verschiebungen und die Bewegung zwischen Rasterzuständen sind durch
  deterministische Variationen und CSS angenähert; bei reduzierter Bewegung
  entfällt die Animation.
- Kreide verwendet den Originalhintergrund und die Originalbilder. Hover und
  Tastaturfokus geben den Bildausschnitt frei und blenden die Umgebung weiss
  ab; bei reduzierter Bewegung erfolgt die Aufhellung ohne Übergang. Klick
  öffnet den gemeinsamen Bildbetrachter.
- Studien verwendet den Originalhintergrund und die Originalbilder. Für die
  Ruheansicht wurden transparente Vorschauen anhand der Schwellenwerte und
  Faltungsmatrix des Originalcodes erstellt. Hover und Tastaturfokus zeigen
  das vollständige Bild mit Schatten; CSS überblendet und bewegt die Bilder
  als Annäherung an die dynamische Flash-Freistellung. Bei reduzierter
  Bewegung erfolgen die Änderungen ohne Animation.
- Portraits verwendet Originalhintergrund, Originalbilder und die im Film
  festgelegten Positionen. Individuelle SVG-Displacement-Filter nähern das
  Perlin-Noise und den überlagerten Farbverlauf an. Auf Rückmeldung vergrössert
  Hover oder Tastaturfokus das Bild beim Glätten leicht; der rechteckige
  Schatten wird erst danach eingeblendet. Die Noise-Seeds sind deterministisch
  und ändern sich nach dem Glätten; bei reduzierter Bewegung erfolgen die
  Zustandswechsel ohne Animation.
- Figuren verwendet die Originalbilder und den exportierten Titel. Die
  zufälligen Positionen des Originals sind deterministisch angenähert; die
  Tiefenstaffelung und gleitenden Übergänge folgen dem Originalcode. Die
  Tiefe lässt sich auch per Tastatur oder Touchknöpfen verändern. Tastaturfokus
  zeigt die gewählte Figur mittig; bei reduzierter Bewegung entfallen Übergänge.
- Skulpturen verwendet den Originalhintergrund, Originalbilder und die im
  Film festgelegten Positionen und Grössen. Die Vorschau erscheint auch bei
  Tastaturfokus; Schatten sind mit CSS angenähert.
- Relief verwendet den Originalhintergrund und die aus dem Film exportierten
  Maskenformen für Auswahl und Trefferflächen. Bei Hover oder Tastaturfokus
  verstärkt ein SVG-Faltungsfilter die Kanten der leicht entsättigten Umgebung;
  das gewählte Werk bleibt unverändert. Der Effekt schaltet unmittelbar um.
- Fundgrube verwendet die Originalbilder und die aus dem Film exportierte
  Titelkarte. Zufällige Platzierung, Drehung und Freiräumen der Karte sind an
  den Originalcode angelehnt; verdrängte Bilder beschleunigen und bremsen
  danach sanft ab. Bei jedem
  Einstieg und bei erneuter Auswahl im Untermenü wird neu gemischt und die
  Anfangsanimation erneut abgespielt. Alle Bilder bleiben auch bei Überlagerung
  per Tastatur erreichbar; reduzierte Bewegung setzt die Anordnung ohne Animation.
- Zur Person enthält den vollständigen biografischen Originaltext als
  scrollbaren SVG-Schriftumriss mit alternativem Screenreader-Text. Mausrad,
  Pfeiltasten und ein mit der Originalgrafik gestalteter Schieber bewegen den
  Text. Grafik und Plastik verwenden ihre Originalhintergründe, Schriftzüge,
  Vorschaubilder und, auf Grafik, die Originalrahmen. Die Hover-Effekte sind
  angenähert; auf Grafik wurde ein fehlerhaft rechteckig beschnittener
  Export-Filter durch einen CSS-Textschatten ersetzt.
- Home = Zuhause verwendet die ursprünglichen Textumrisse, Hintergründe und
  Bildpositionen. Die zehn Bilder zeigen bei Hover oder Fokus eine Vorschau
  und öffnen ihren eigenen Bildsatz im gemeinsamen Bildbetrachter. Der Text
  ist auch als verlinkte Textdatei zugänglich.
- IN MEMORIAM und Ausstellungen nutzen die Originalgrafiken. Kontakt
  kombiniert das Original ohne Gästebuch und veraltete Mailadresse mit dem
  vorhandenen aktuellen Mailto-Link. Der Katalog verwendet die vier
  Originalseiten, eine Lupe und eine per Ecke, Klick oder Tastatur bedienbare
  Blattbewegung; die CSS-Perspektive nähert die Flash-Faltung an.
- Dies ist eine Prüfung der bisher bearbeiteten Ansichten, keine vollständige
  Inventarisierung aller noch nicht portierten Unterseiten. Die
  Startseiten-Symbole zeigen ihre Infotafeln bei Hover/Fokus; der Brief öffnet
  das Mailprogramm mit der aktualisierten Kontaktadresse. Die Kontakttafel
  kombiniert den ursprünglichen Hintergrund mit neuem HTML-Text.
- Erste Effektstudie: Die Menüschrift und die Hover-/Fokus-Unterstreichungen
  verwenden getrennte SVG-Displacement-Filter. Die vorhandenen originalen
  SVG-Kachelrahmen bleiben erhalten und werden zusätzlich gefiltert: identische
  Filterparameter, aber ein eigener stabiler Seed pro Rahmen. Text und
  Bedienflächen bleiben HTML; die Verzerrungen sind statisch. Die Werte sind
  eine visuelle Annäherung, keine Übernahme identischer Flash-Parameter.
- Menü-Nacharbeit: Die Farbpaare wechseln mit der sichtbaren Seite, das
  Untermenü ist kräftiger und seine Einträge sind leicht unterschiedlich
  geneigt. Unscharfe farbige Textschatten unterstützen die Lesbarkeit; auf
  Leinwand werden dafür bewusst hellere Halos verwendet. Menüleiste und
  Untermenü-Balgen werden separat verzerrt, die Bedienflächen nicht. Der
  Balgen verwendet die aus `Main.swf` exportierte Originalgrafik als Maske.
  Anders als im Original ist die Vordergrundfarbe im Bildbetrachter stabil
  dunkelgrau statt zufällig.
- Die Bühne und alle vorhandenen Assets werden gemeinsam skaliert; die
  Originalanordnung und das Seitenverhältnis bleiben erhalten. Die
  Verzerrungen von Menüleiste, Untermenü-Balgen und Kachelrahmen wurden
  abgeschwächt und langwelliger eingestellt.
- Die Menüleiste blendet beim Verlassen langsam aus; zwischen dem
  Malerei-Menüpunkt und seinem Untermenü liegt keine Hover-Lücke. Die
  Kachelrahmen sitzen etwas enger und die Startseitenbeschriftung „Zur Person“
  bleibt innerhalb der Bühne.
- Nach einem Mausklick hält der verbleibende Menüfokus die Leiste nicht mehr
  offen; bei Tastaturfokus bleibt sie weiterhin sichtbar. Die Kachelrahmen
  wurden nach Rückmeldung wieder leicht vergrössert.
- Der Bildbetrachter zeigt links einen Stapel aus gefilterten Bildkanten:
  deterministisches eindimensionales Gradient-Noise verschiebt ihre
  X-Positionen um eine gemeinsame Mittelachse, pro Kante verzerrt ein
  SVG-Perlin-Filter die Bildfarben.
  Die schmalen Kanten übernehmen die Bildfarben und ihre Breite entspricht
  der Thumbnailbreite bei einheitlicher Höhe. Hover und Tastaturfokus klappen
  eine anklickbare Vorschau nach oben auf und verschieben die darüberliegenden
  Kanten. Beim Einstieg ist das gewählte Bild aufgeklappt; Pfeiltasten schliessen
  den Stapel, ohne den Tastaturfokus zu entfernen. Alle 37 Bilder
  sind ohne Scrollbalken erreichbar; während der Diashow bleibt der Stapel
  ausgeblendet.
- Pfeile rechts/oben und links/unten wechseln vor bzw. zurück. Die Steuerleiste
  ist beim Betreten sichtbar und blendet erst nach Klick oder Taste und zwei
  Sekunden Inaktivität aus; Hover, Fokus und weitere Interaktion zeigen sie.
  Der Bildbereich endet oberhalb der Steuerleiste. Die Überblendung zwischen
  Bildern ist noch nicht umgesetzt.

## Bekannte Unterschiede und nächste Schritte

- Das weitere dynamische organische Verhalten und die Übergänge sind noch nicht
  originalgetreu. Das Pendeln in Leinwand und das obere Menü sind Annäherungen.
  Figurative verwendet deterministische statt zufälliger Grössen- und
  Höhenvariationen sowie einen CSS-Schatten statt des Flash-Leuchtfilters.
  Miniaturen nähert die perspektivische Bildverzerrung und das Leuchten mit CSS
  an und verwendet deterministische statt zufälliger Höhenvariationen.
  Die Galerie-Schieber verwenden Originalgrafiken, aber native Range-Elemente
  statt der Flash-Mechanik.
- Die erste Filterstudie an Menü und Kachelrahmen ist umgesetzt; ihre Stärke
  und Anmutung können nach Rückmeldung weiter abgestimmt werden. Linien und
  ein regelbarer Bild-Displacement-Effekt sind noch offen. Jeweils mit Ruffle
  vergleichen, die Technik vom jeweiligen Originalbefund abhängig wählen und
  reduzierte Bewegung beachten.
- Die Galerien unter Grafik und Plastik sind inzwischen umgesetzt. Jede
  verwendet ihre eigene Gestaltung und Interaktion und den gemeinsamen
  Bildbetrachter.
- Vor der Umsetzung jede Originalgalerie einzeln in Ruffle und anhand der
  Originaldateien untersuchen: Anordnung, Hintergründe, Hover, Navigation,
  Scrollen, Animationen und Übergang zur Detailansicht. Bei unklaren Konzepten
  zunächst nachfragen. Die Umsetzung anschliessend pro Galerie mit dem Original
  vergleichen und ihre Bedienung prüfen.
- Komplexe Animationen, eine mögliche Shader-Implementierung und das
  Entknüllen eines Bildes können separat folgen; eine eigene Hochformatansicht
  ist derzeit nicht vorgesehen.

## Validierung

Die höhenbegrenzte Skalierung und die gedrehte Touch-Ansicht wurden in
verschiedenen Fenstergrössen und Geräteausrichtungen geprüft. Touch-Navigation,
Fundgrube und das Ziehen im Katalog funktionieren auch in der gedrehten
Ansicht.

Der Prototyp wurde lokal direkt per `file://` im Browser geprüft: Navigation,
37 Bilder, Bildwechsel inklusive Umlauf, Galerie-Schieber mit Maus und
Tastatur, Diashow mit Sechs-Sekunden-Takt und Timerstopp beim Verlassen.
Startseite, Malerei und Galerie wurden visuell mit den lokalen
Ruffle-Referenzen verglichen. Weitere Browser und Bildschirmformate sind noch
nicht systematisch geprüft. Beim Menü wurden Filterausgabe, unterschiedliche
Rahmen-Seeds, Farbwechsel aller vorhandenen Ansichten und Fallback bei ungültigen
Routen sowie Maus- und Tastaturbedienung im Browser überprüft.
Die proportionale Skalierung wurde bei Fensterbreiten von 390 bis 2200 Pixeln
und auch bei zu geringer Fensterhöhe geprüft. Bei 390 und 1440 Pixeln wurden
Kacheln, Galerie-Schieber per Tastatur, Bildwechsel und Menü erneut getestet.
Nach der Anpassung auf 85 % wurden Skalierung, Beschriftung, Hover-Übergang,
Ausblenden und Tastaturbedienung bei 390, 1400 und 1600 Pixeln geprüft.
Nach der Fokuskorrektur wurden Haupt- und Untermenü-Mausklicks mit
anschliessendem Ausblenden, Tastaturnavigation und der Wechsel zurück zur Maus
geprüft; die neue Kontaktanzeige und ihr Link wurden ebenfalls kontrolliert.
Im Bildbetrachter wurden alle 37 Kanten auf Erreichbarkeit und alle 37
Grossbilder auf Abstand zur Steuerleiste geprüft, ausserdem Vorschauen,
Pfeiltasten, Umlauf, Ausblenden, Diashow-Takt und -Stopp sowie reduzierte
Bewegung. Vorschauen wurden auch bei 390 und 1400 Pixeln Fensterbreite geprüft.
Nach dem Umbau wurden die Proportionen und die Erreichbarkeit aller 37
Stapelbilder bei beiden Breiten sowie das Verschieben der Nachbarn, Maus- und
Tastaturwechsel und der Einstieg mit verschiedenen Galeriebildern überprüft.
Danach wurden die Mittelachsen aller Stapelbilder, die Galerie-Pfeile per
Hover und Tastatur, der Schieber sowie Pendeln, Schnuranschluss, Rückkehr zur
Ruhe und reduzierte Bewegung im Browser geprüft.
Nach Ergänzung der Hauptseiten wurden Originalansichten visuell verglichen,
Startseitenlinks, History, Farbthemen und Bilddateien sowie das Untermenü mit
Tastaturfokus geprüft. Die Biografie wurde per Mausrad, Tastatur und Schieber
bis zum Textende und zurück bewegt. Alle vier Viewer-Pfeiltasten schliessen den
Stapel; anschliessender Fokus und Hover sowie Diashow-Start/Stopp funktionieren.
Das stärkere Pendeln wurde einschliesslich Schnur und reduzierter Bewegung
erneut geprüft.
Nach dem Verschieben wurden Prototyp und Bildbetrachter über einen temporären
lokalen HTTP-Server geprüft, ebenso die Ruffle-Vorschau und ihre Ressourcen.
Das Vorexperiment wurde an seinem bisherigen Ort erneut geladen. Der direkte
Dateizugriff auf den neuen Ordner war in der integrierten Browserumgebung
wegen ihrer Ordnerfreigabe nicht möglich.
Figurative wurde mit dem Original in Ruffle visuell verglichen; Hover,
Randsteuerung, Mausrad, Schieber, Tastatur, History, ungültige Routen und
Bildbetrachter einschliesslich Diashow wurden lokal geprüft. Alle 112 Bilder
und Thumbnails stimmen byteweise mit dem Archiv überein. Viewer-Wechsel zu
Leinwand und eine Fensterbreite von 390 Pixeln wurden ebenfalls geprüft.
Abstrakta wurde visuell mit Ruffle und dem Originalcode verglichen; Hover,
Schieber, Randzonen, Mausrad, Tastatur, Bildbetrachter und Diashow wurden
geprüft, ebenso der Wechsel zu den anderen Galerien und eine schmale Ansicht.
Alle 84 Bilder und Thumbnails entsprechen dem Originalarchiv.
Akt wurde mit Ruffle und den Filmdefinitionen abgeglichen; alle 15
Trefferflächen, Rahmen und Farben wurden geprüft, ebenso Tastaturfokus,
Bildbetrachter, Diashow, reduzierte Bewegung und eine schmale Ansicht. Die
30 Bilder und Thumbnails entsprechen dem Originalarchiv.
Miniaturen wurde mit Ruffle und dem Originalcode verglichen; Hover, Fokus,
Schieber, Randsteuerung, Mausrad und Tastatur wurden geprüft. Vier Bilder
einschliesslich des letzten wurden per Maus in den Bildbetrachter geöffnet;
Umlauf, Rückkehr, Diashow und Timerstopp wurden kontrolliert. Die 72
Stapelbilder liegen auch bei 390 Pixeln Fensterbreite innerhalb des Stapels.
Alle 144 Bilder und Thumbnails entsprechen dem Originalarchiv, ihre Reihenfolge
dem XML. Die übrigen vier Galerien und ihre Viewer-Routen wurden erneut
aufgerufen.
Die fünf Personenseiten wurden lokal geprüft; Home = Zuhause, Kontakt,
Ausstellungen und der Katalog auch visuell mit Ruffle verglichen. Getestet
wurden die Routen, alle zehn Zuhause-Bilder und Stapelvorschauen, Hover,
Textschieber, Bildwechsel und Diashowstopp. Beim Katalog wurden Ziehen,
Abbruch einer kurzen Ziehbewegung, Tastatur, Lupe, Rückkehr während einer
Blattbewegung und reduzierte Bewegung geprüft. Die Katalognavigation
funktionierte auch bei 390 Pixeln Fensterbreite. Kontakt und die fünf
Personenlinks enthalten keine Gästebuchverweise.
Tusche wurde mit Ruffle und dem Originalcode verglichen. Rastergeometrie,
Hover, Fokus, reduzierte Bewegung, Rücksetzen, Bildbetrachter einschliesslich
Diashow und Wechsel zu Figurative sowie eine schmale Ansicht wurden geprüft.
Alle 45 Bilder und 45 Vorschaubilder sind bytegleich mit dem Originalarchiv.
Kreide wurde visuell und anhand des Originalcodes verglichen; Hover, Fokus,
reduzierte Bewegung, vier Viewer-Einstiege, Umlauf, Diashow, Galerie-Wechsel,
ungültige Routen und eine schmale Ansicht wurden geprüft. Alle 28 Bilder und
28 Vorschaubilder entsprechen dem Originalarchiv und der XML-Reihenfolge.
Studien wurde visuell und anhand des Originalcodes verglichen. Alle 28
Trefferflächen, Hover, Fokus, reduzierte Bewegung, vier Viewer-Einstiege,
Umlauf, Diashow, Galerie-Wechsel, ungültige Routen und eine schmale Ansicht
wurden geprüft. Die 28 Bilder und 28 Vorschaubilder entsprechen dem Archiv
und der XML-Reihenfolge.
Portraits wurde mit Ruffle und dem Originalcode verglichen. Alle 17
Trefferflächen, Hover, Glätten und Rückkehr zur Verformung, Tastaturfokus,
reduzierte Bewegung, vier Viewer-Einstiege, Umlauf, Diashow, Galerie-Wechsel,
ungültige Routen und eine schmale Ansicht wurden geprüft. Alle 17 Bilder und
17 Vorschaubilder sind bytegleich mit dem Originalarchiv.
Figuren wurde mit Ruffle und dem Originalcode verglichen. Hover, Mausrad,
Tastaturfokus aller 14 Figuren, reduzierte Bewegung, Viewer-Einstieg und
Umlauf sowie Touch-Bedienung in einer schmalen Ansicht wurden geprüft. Alle
14 Bilder und 14 Vorschaubilder sind bytegleich mit dem Originalarchiv.
Skulpturen wurde mit Ruffle und dem Originalcode verglichen. Alle 19
Trefferflächen und Tastaturfokus, mehrere Hover-Vorschauen, Viewer-Einstieg,
Umlauf und Touch-Einstieg in einer schmalen Ansicht wurden geprüft. Alle 19
Bilder und 19 Vorschaubilder sowie der Hintergrund sind bytegleich mit dem
Originalarchiv.
Relief wurde mit Ruffle und dem Originalcode verglichen. Alle 13 Trefferformen
und Tastaturfokus, der dreiteilige Bereich von Bild 9, Hover, Viewer-Einstieg
und Umlauf sowie Touch-Einstieg in einer schmalen Ansicht wurden geprüft.
Alle 13 Bilder und 13 Vorschaubilder sowie der Hintergrund sind bytegleich
mit dem Originalarchiv.
Fundgrube wurde mit Ruffle und dem Originalcode verglichen. Neumischen,
Hover, Tastaturfokus aller 51 Werke, reduzierte Bewegung, Viewer-Einstieg und
Umlauf sowie Touch-Bedienung in einer schmalen Ansicht wurden geprüft. Alle
51 Bilder und 51 Vorschaubilder sind bytegleich mit dem Originalarchiv.
