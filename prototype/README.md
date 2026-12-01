# Helmut Lechner

[Website auf GitHub Pages](https://nicolasruh.github.io/HelmutLechner/).

Die Quelldateien liegen weiterhin in `prototype/`. Für die Veröffentlichung
erzeugt `build.js` im Projektverzeichnis statische Seiten für alle Galerien und
Einzelbilder. Lokal mit Node.js ab Version 18 erstellen und über HTTP ansehen:

```sh
npm ci
npx playwright install --only-shell chromium
npm test
node build.js
python3 -m http.server 8000 --directory dist
```

Danach `http://localhost:8000/` öffnen. Das Ausgabeverzeichnis `dist/` muss vor
dem Build nicht existieren; für einen weiteren Build ein neues Ausgabeverzeichnis
als Argument angeben oder das erzeugte `dist/` vorher entfernen. Der
GitHub-Actions-Workflow testet Build und Browserinteraktionen und veröffentlicht
`dist/` bei Pushes auf `main` auf GitHub Pages. Playwright und Chromium werden
nur für die Tests benötigt, nicht für den Build oder den Betrieb der Website.

Die Startseite liegt an der Projektwurzel; Galerien und Bilder haben direkt
aufrufbare Pfade wie `fundgrube/` und `fundgrube/1/`. Bisherige Links mit
`#/` und Aufrufe von `index.html` werden im Browser auf die sauberen Adressen
umgestellt. Diese Umstellung und die interaktive Website benötigen JavaScript.
Ein direkter Aufruf per `file://` wird nicht unterstützt.

Auf der Startseite schaltet ein Symbol den Vollbildmodus ein oder aus, sofern
der Browser ihn unterstützt. Symbol und Hinweis zeigen die jeweils mögliche
Aktion. Vollbild kann auch mit Escape beendet werden.

Die Bühne ist intern 1000 × 590 Pixel gross und wird proportional auf
höchstens 85 % der Fensterbreite und 95 % der Fensterhöhe skaliert und
zentriert. Auf Geräten mit primärer Touch-Bedienung wird die Ansicht im
Hochformat seitlich gedreht, sodass sie beim Drehen des Geräts im Querformat
lesbar ist. Eine Bildschirm-Ausrichtungssperre wird nicht benötigt. Die
vorhandenen Bilder werden mit skaliert; ein separates Hochformat-Layout gibt es
nicht.

Die Hauptseiten Zur Person, Malerei, Grafik und Plastik sind erreichbar.
Unter Zur Person sind Home = Zuhause, IN MEMORIAM, Ausstellungen, Katalog und
Kontakt umgesetzt; das Gästebuch entfällt bewusst. Auf Zur Person und Home =
Zuhause lassen sich die Texte mit Mausrad, Pfeiltasten oder dem Schieber lesen.
Die zehn Bilder auf Home = Zuhause zeigen bei Hover oder Tastaturfokus eine
grössere Vorschau und öffnen den gemeinsamen Bildbetrachter. Der vollständige
Text ist zusätzlich über einen bei Tastaturfokus sichtbaren Link als Textdatei
verfügbar.
Im Katalog blättern Ziehen oder Klicken an der unteren Seitenecke, die
entsprechenden Schaltflächen oder die linken und rechten Pfeiltasten. Bei
Mausbewegung über einer Seite erscheint eine Lupe; die Seite lässt sich auch
in Originalgrösse öffnen. Die Blattbewegung ist eine CSS-Annäherung an das
Original und entfällt bei reduzierter Bewegung.
Unter Grafik zeigt Tusche 45 Bilder in fünf Reihen und neun Spalten. Bei
Hover oder Tastaturfokus vergrössert sich das ausgewählte Bild, während sich
die übrigen Bilder entsprechend ihrer Zeile und Spalte neu anordnen.
Kreide zeigt 28 quadratische Bildausschnitte in vier Reihen. Bei Hover oder
Tastaturfokus erscheint das vollständige Vorschaubild und die Umgebung
verblasst. Studien zeigt 28 überlagerte, teilweise freigestellte Zeichnungen;
bei Hover oder Fokus entfalten sie sich zum vollständigen Vorschaubild.
Portraits zeigt 17 überlappende, verformte Bilder: Bei Hover oder Fokus
glätten und vergrössern sie sich; danach erscheint ein weicher Schatten.
Drucke zeigt 73 Bilder in einer diagonalen, perspektivischen Reihe. Bei Hover
oder Fokus klappt das Bild nach vorne. Figurenschieber, Randzonen, Mausrad und
Tastatur bewegen die Reihe bis das letzte Bild vollständig sichtbar ist. Alle
fünf Galerien öffnen ihre Bilder im gemeinsamen Bildbetrachter.
Unter Plastik zeigt Figuren 14 transparente Skulpturen in einer beweglichen
Tiefenstaffelung. Mausbewegung verändert den Blickpunkt; Hover hebt die Figur
weiss hervor und bewegt sie zum Zeiger. Mausrad, Pfeiltasten und Touchknöpfe
verändern die Tiefe. Tastaturfokus rückt die gewählte Figur in die Mitte;
ein Klick oder Enter öffnet sie im gemeinsamen Bildbetrachter. Skulpturen
zeigt eine feste Collage mit 19 Werken. Hover oder
Tastaturfokus zeigt links eine grössere Vorschau; ein Klick oder Enter öffnet
das Werk im Bildbetrachter. Relief zeigt 13 Werke in einer festen Wandcollage.
Bei Hover oder Tastaturfokus bleibt das gewählte Werk unverändert, während die
Umgebung entsättigt und ihre Kanten verstärkt werden; ein Klick oder Enter
öffnet den Bildbetrachter.
Fundgrube verteilt 51 Bilder zufällig um die Titelkarte. Hover oder Fokus
vergrössert das Bild; ein Klick öffnet den Bildbetrachter. Ein Klick auf die
Titelkarte, ein erneuter Einstieg oder die nochmalige Auswahl im Untermenü
mischt die Bilder neu und spielt die Anfangsanimation ab.
Umgesetzt ist auch der Weg Malerei → Leinwand mit Bildbetrachter,
Galerie- und Einzelbildnavigation. In der Leinwand-Galerie bewegen Hover über
den seitlichen Pfeilen sowie die linken und rechten Pfeiltasten die Bilder.
Der Schieber bleibt mit Maus und Tastatur bedienbar. Bilder pendeln bei Hover
oder Tastaturfokus leicht an ihrer Schnur; bei reduzierter Bewegung entfällt
das Pendeln. Figurative zeigt 56 Bilder in zwei Reihen: Hover oder Tastaturfokus
vergrössert die Vorschau und hebt sie weiss hervor. Der Figurenschieber, die
unsichtbaren Randzonen, Mausrad und Tastatur bewegen die Galerie. Abstrakta
zeigt 42 Bilder in zwei vertikalen Spalten; bei Hover oder Fokus vergrössert
sich die Vorschau. Der Gesichtsschieber, Randzonen, Mausrad und Tastatur
bewegen die Galerie. Akt zeigt eine feste Collage mit 15 Werken: Bei Hover
oder Fokus wird die Umgebung bildabhängig eingefärbt und das ausgewählte Werk
schwarz umrahmt. Miniaturen zeigt 72 Bilder in einer perspektivischen Reihe:
Hover oder Tastaturfokus dreht das jeweilige Bild nach vorne. Blumenschieber,
Randzonen, Mausrad und Tastatur bewegen die Reihe. Alle fünf Galerien öffnen
ihre jeweiligen Bilder im gemeinsamen Bildbetrachter.
Im Bildbetrachter öffnet Hover oder Tastaturfokus eine
Kante des Bilderstapels nach oben zur Vorschau; ein Klick darauf wählt das
Bild. Beim Tastatureinstieg liegt der Fokus auf dem ausgewählten Bild und
kehrt beim Verlassen zur ursprünglichen Galerieauswahl zurück. Der Stapel
hat einen Tab-Stopp; Pfeiltasten wählen auch dort das nächste oder vorherige
Bild. Beim Einstieg ist das ausgewählte Bild bereits aufgeklappt.
Rechts/oben blättert vorwärts, links/unten rückwärts. Während der Diashow ist
der Stapel ausgeblendet; automatische Bildwechsel ersetzen den aktuellen
Browser-History-Eintrag, manuelle Wechsel erzeugen weiterhin eigene Einträge.
Die Steuerleiste blendet erst nach einer Interaktion
und zwei Sekunden Inaktivität aus und erscheint bei Hover, Fokus oder erneuter
Interaktion wieder.
Informationen zu Navigation, Gestaltung und
Copyright erscheinen an den Startseiten-Symbolen; das Briefsymbol öffnet das
E-Mail-Programm. Die Kontakttafel verwendet den originalen grafischen
Hintergrund mit aktualisierter Adresse als HTML-Text.

Die verwendeten Bilder und die grafischen Rahmen stammen aus dem vorhandenen
Flash-Projekt, die Bildbetrachter-Leiste und einige SVGs wurden aus den SWFs
exportiert. Die Introtexte und Kachelbeschriftungen erscheinen als originale
statische Schriftumrisse; ihre Texte stehen zusätzlich für Screenreader bereit,
sind aber nicht sichtbar auswählbar. Die Freigabe zur Veröffentlichung dieses
Repositorys wurde bestätigt; für eine anderweitige Weiterverwendung der
enthaltenen Bilder und Schriften sind die jeweiligen Nutzungsrechte separat zu
beachten. Die Bildreihenfolgen entsprechen `XML/Leinwand.xml`,
`XML/Figurative.xml`, `XML/Abstrakta.xml`, `XML/Akte.xml` und
`XML/Miniaturen.xml`, `XML/Tusche.xml`, `XML/Kreide.xml` und
`XML/Studien.xml`, `XML/Portraits.xml`, `XML/Drucke.xml` und
`XML/Figuren.xml`, `XML/Skulpturen.xml`, `XML/Relief.xml` und
`XML/Fundgrube.xml`.

Die Anordnung und manche Interaktionen bleiben Annäherungen an die
Ruffle-Vorschau. In Figurative sind die im Original zufälligen Grössen- und
Höhenvariationen deterministisch angenähert; das weisse Leuchten ist ein
CSS-Schatten. Miniaturen verwendet ebenfalls deterministische Höhenvariationen;
die perspektivische Verzerrung und das Leuchten sind mit CSS angenähert.
In Tusche sind die zufälligen Perlin-Verschiebungen und die Bewegung zwischen
den Rasterzuständen durch deterministische Variationen und CSS angenähert;
bei reduzierter Bewegung erfolgen die Grössenänderungen ohne Übergang.
Die Überblendung in Kreide ist mit CSS angenähert; bei reduzierter Bewegung
erfolgt die Aufhellung ohne Übergang.
Studien verwendet vorab freigestellte Vorschaubilder; das dynamische
Freistellen des Originals wird durch CSS-Bewegung und Überblendung angenähert
und entfällt bei reduzierter Bewegung.
In Portraits nähern individuelle SVG-Displacement-Filter das Perlin Noise
des Originals an. Ihre Seeds ändern sich nach der Auswahl deterministisch;
bei reduzierter Bewegung erfolgt das Glätten ohne Animation.
In Drucke ist die perspektivische Verformung mit CSS angenähert; bei reduzierter
Bewegung klappt das Bild ohne Übergang auf.
In Figuren sind die im Original zufälligen Positionen deterministisch
angenähert. Die Tiefenbewegung wird zeitbasiert nachgebildet und erfolgt bei
reduzierter Bewegung ohne Übergang.
Relief verwendet die originalen Trefferformen und einen SVG-Faltungsfilter,
der bei Auswahl die Kanten der leicht entsättigten Umgebung verstärkt. Der
Effekt wird unmittelbar ein- und ausgeschaltet.
In Fundgrube sind die zufälligen Positionen und das Freiräumen der Titelkarte
an das Original angelehnt. Die verdrängten Bilder beschleunigen und bremsen
danach sanft ab; bei reduzierter Bewegung entfallen die Animationen.
Die Menüschrift und ihre Hover-/Fokus-Unterstreichungen
verwenden statische SVG-Displacement-Filter. Die originalen Kachelrahmen bleiben
erhalten und erhalten zusätzlich denselben Filter mit je eigenem Seed.
Frequenz und Stärke stehen in den Filterdefinitionen in `index.html`; die
Seeds für die Rahmen werden in `app.js` vergeben. Die Menüschrift bleibt
echter HTML-Text und ist eine Annäherung an die Schrift des Originals.

Das Menü übernimmt die Farbpaarungen der vorhandenen Seiten aus dem
Flash-Projekt. Die weichgezeichneten Kontrastflächen hinter der Schrift und
die verzerrten Hintergründe sind Annäherungen; für den Untermenü-Balgen wird
die aus `Main.swf` exportierte Originalgrafik als Maske verwendet. Im
Bildbetrachter verwendet die Website ein festes helles Farbschema statt der
zufälligen Farbe des Originals.

Insbesondere das weitere dynamisch-organische Verhalten und weitere Animationen
fehlen noch; der Bildwechsel hat bislang keine Überblendung.
Referenzbilder und weitere Befunde: [context.md](../context.md).
