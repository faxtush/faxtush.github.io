# Project You, Quellen

Zwei Fassungen aus denselben Quellen: ein Artifact in Claude und die eigene App unter https://faxtush.github.io (Branch `main`, GitHub Pages).
Hier stehen keine persönlichen Daten und keine Schlüssel, und es sollen auch nie welche hinein.

| Datei | Inhalt |
|---|---|
| `teil_a.js` | Hilfen, Daten, gemeinsame Punkte von „Listen“ und „Leben“, Zeilen |
| `zeichnen.js` | alle Ansichten: Heute, Tag, Woche, Listen, Bereiche, Wetter, Himmel der Gebete, Kacheln verschieben |
| `klug.js` | Datum im Text, Wiederholungen, islamischer Kalender, Suche, Treppe im Zeitplan, Regale im Einkaufszettel, Glasperlen |
| `teil_b.js` | Lebensrad und Säulen in 3D, Überblick, Formulare (F), Aktionen (A), Start |
| `page.html`, `style.css`, `designs.py` | Seite, Stil, drei Designs |
| `eigen.js` | nur eigene App: Speicher, Abgleich, Papierkorb, Einrichten, Post von Claude, neue Fassungen |
| `bauen.py`, `zusammen.sh` | Bau |
| `post.py` | Einträge verschlüsselt an die App schicken |

## Ändern
1. Quellen ändern, dann `ZIEL=/pfad ./zusammen.sh`. Es entstehen `planer/index.html` und `web/`.
2. Eigene App: Inhalt von `web/` in den Branch `main` kopieren (post.json dort nicht überschreiben) und hochladen. Geräte holen sich die neue Fassung selbst.
3. Fassung in Claude: `planer/index.html` als neue Version des Artifacts sichern.
4. Quellen hier im Branch `quelle` mitziehen.

## Einträge schicken
`python3 post.py <Schlüssel> post.json < nachricht.json`, dann post.json im Branch `main` hochladen. Der Schlüssel steht in der Datenbank des Artifacts, Eintrag `post`, Feld `k`. Die Nachricht ist verschlüsselt, das Format steht oben in `post.py`.

## Daten
Einträge haben `type`: block (Wochenplan), task, shop, habit, goal, set, klein. Tage liegen unter `lists/days/JJJJ-MM-TT`.
Schritte (`steps`) und Zeitplan (`phases`) stehen beim Bereich (`goal`), erscheinen aber überall als Aufgaben. Ihre id ist der Weg, zum Beispiel `ziel1|phases|0|steps|2`. `aufg()` liefert alles zusammen, `hole(id)` einen Punkt, `upd(id, …)` ändert ihn an der richtigen Stelle.

Eigene Überschriften auf „Heute“ stehen im Eintrag `namen` (`task_n`, `task_e` …), die Reihenfolge der Bereiche in `kacheln.ber`. Das Wetter kommt in der eigenen App von Open-Meteo und liegt nur im Browser (`project-you-wetter`), es wird nicht abgeglichen.

Wiederkehrende Aufgaben haben `wdh` (`t`, `w`, `2w`, `m`). Beim Abhaken entsteht die nächste, Rückgängig nimmt sie wieder weg. Einkäufe haben auf Wunsch `reg` (Regal), sonst rät `regalVon`.

Papierkorb und Tageskopien liegen nur auf dem jeweiligen Gerät in der IndexedDB `project-you`: `korb` hebt Gelöschtes 30 Tage auf, `tag` eine Kopie pro Tag, 14 Tage lang.

## Fenster
Wer ein Fenster wegwischt oder daneben tippt, speichert Änderungen (`wegD`). „Schließen“ und Escape verwerfen sie.

## Schlaf, Glas, Kalender (25.12.2026)
- Schlaf: Feld `sl` im Tages-Eintrag (Stunden, halbe Schritte). Kachel `sch` auf „Heute“ (`schlafZ`), Verlauf im Überblick (`schlafU`), beides in `klug.js`.
- Glas mit guten Ideen: Eintrag `glas` ({type:'set', a:[…]}), erscheint nur bei „mies“ oder „naja“ (`glasZ`).
- Kalender-Knopf im Aufgabenfenster, nur in der eigenen App und nur mit Datum. Am iPhone/iPad öffnet sich Safari mit `#termin=…` (Block oben in `eigen.js`), sonst wird eine Datei geladen. Dort öffnet der Knopf den Termin als `blob:`-Adresse ohne `download`, weil Safari `data:`-Adressen sperrt. Nimmt sie den Weg über die Datei, merkt sich Safari das (`project-you-kal`) und der große Knopf lädt ab dann die Datei.
- Neue Kacheln fügt `ordnung()` in eigene Anordnungen hinter ihrem üblichen Vorgänger ein.
