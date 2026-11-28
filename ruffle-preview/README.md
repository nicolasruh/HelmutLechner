# Lokale Flash-Vorschau

Die Vorschau verwendet die Originaldateien im Archiv unverändert. Ruffle sowie
die Filme und Bilder werden für die Vorschau lokal geladen.

Einmalig in diesem Ordner:

```sh
npm install
```

Danach:

```sh
python3 server.py
```

Die angezeigte Adresse im Browser öffnen. Mit `Ctrl+C` wird der Server beendet.
Standardmässig wird `~/Documents/Archiv/Sites/OpaBern2008` verwendet. Falls das
Projekt an einem anderen Ort liegt:

```sh
python3 server.py --project "/Pfad/zum/Projekt"
```

Bei Bedarf lässt sich mit `--port 8766` ein anderer lokaler Port wählen. Die
Vorschau ist nur auf diesem Computer erreichbar. Ruffle kann sich vom
ursprünglichen Flash Player unterscheiden; sie ist eine Referenz, kein
garantiert identisches Abbild.
