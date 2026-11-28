# Projektkontext: Portierung der Flash-Website

Diese Datei bei wesentlichen Entscheidungen, Befunden und Arbeitsschritten
fortschreiben. Sie beschreibt den aktuellen Prototyp, nicht bereits eine
vollständige Portierung.

## Ziel und Rahmen

- Die Flash-Künstlerwebsite zunächst möglichst originalgetreu mit modernen
  Webtechnologien nachbilden. Besonders wichtig ist ihr handgemachter,
  organischer Charakter.
- Basis: Bühne von intern 1000 × 590 Pixeln, ohne responsives Redesign.
  Sie wird proportional auf 85 % der Fensterbreite skaliert und zentriert.
  Ist sie höher als das Fenster, ist sie vertikal scrollbar; stark abweichende
  Formate wie Hochformat sollen später gesondert behandelt werden.
- Die ursprünglichen Filme haben 1000 × 590 Pixel; die ursprüngliche Einbettung
  nutzte 100 % × 100 % und Flash `Stage.scaleMode = "noScale"`. Die feste Bühne
  ist eine bewusste Vereinfachung für den ersten Prototyp.
- Das Originalarchiv liegt unter `~/Documents/Archiv/Sites/OpaBern2008` und
  bleibt unverändert. Dort liegen AS2-Quelltexte, FLAs, SWFs, XML und Bilder.

## Lokale Arbeitsstände

- [Prototyp](prototype/index.html): direkt im Browser öffnen; kein Flash und
  kein Server erforderlich. [README](prototype/README.md).
- [Live-Vorschau auf GitHub Pages](https://nicolasruh.github.io/HelmutLechner/):
  wird aus `prototype/` durch `.github/workflows/pages.yml` bei Pushes auf
  `main` veröffentlicht.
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

## Aktueller Prototyp und Asset-Abgleich

- Umgesetzt: die vier Hauptseiten Zur Person, Malerei, Grafik und Plastik
  sowie Leinwand → Bildbetrachter, Navigation zurück und per Browser-History.
  Die weiteren Unterseiten und das Gästebuch sind noch Platzhalter.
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
  reduzierter Bewegung   ist das Pendeln deaktiviert. Der Ausschlag und die Geschwindigkeit wurden
  gegenüber der ersten Version leicht erhöht.
- Zur Person enthält den vollständigen biografischen Originaltext als
  scrollbaren SVG-Schriftumriss mit alternativem Screenreader-Text. Mausrad,
  Pfeiltasten und ein mit der Originalgrafik gestalteter Schieber bewegen den
  Text. Grafik und Plastik verwenden ihre Originalhintergründe, Schriftzüge,
  Vorschaubilder und, auf Grafik, die Originalrahmen. Die Hover-Effekte sind
  angenähert; auf Grafik wurde ein fehlerhaft rechteckig beschnittener
  Export-Filter durch einen CSS-Textschatten ersetzt.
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
  originalgetreu. Galeriebilder sind vereinfacht angeordnet und ihr Pendeln ist
  eine Annäherung. Auch das obere Menü ist bislang eine Annäherung. Der
  Galerie-Schieber verwendet die Originalgrafik, aber ein natives Range-Element
  statt der Flash-Mechanik.
- Die erste Filterstudie an Menü und Kachelrahmen ist umgesetzt; ihre Stärke
  und Anmutung können nach Rückmeldung weiter abgestimmt werden. Linien und
  ein regelbarer Bild-Displacement-Effekt sind noch offen. Jeweils mit Ruffle
  vergleichen, die Technik vom jeweiligen Originalbefund abhängig wählen und
  reduzierte Bewegung beachten.
- Danach weitere Unterseiten auf der erprobten gemeinsamen Grundlage ergänzen.
  Komplexe Animationen, eine mögliche Shader-Implementierung und das
  Entknüllen eines Bildes können separat folgen; Hochformat bleibt ein
  eigenständiger Schritt.

## Validierung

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
