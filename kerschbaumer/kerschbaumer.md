NEON CORE – 2D Arcade Space Shooter
Vollständiger Entwicklungsauftrag für ein browserbasiertes HTML5-Canvas-Spiel
Projekt: NEON CORE – Cyber Defense Arcade Shooter
Entwickler / Credits: Kerschbaumer Raphael
Einsatzbereich: Präsentation am Tag der offenen Tür
Zielplattform: Desktop-PC mit Tastatur und Maus
Technologie: HTML5, CSS3 und Vanilla JavaScript
Ausgabeformat: Eine vollständig lauffähige index.html

1. Projektbeschreibung und Zielsetzung
Agier als erfahrener 2D-Web-Game-Entwickler mit Schwerpunkt auf Arcade-Shootern, Game-Design, Canvas-Rendering und interaktiven Benutzeroberflächen.

Entwickle ein vollständiges, vertikales 2D-Action-Spiel im abstrakten Neon-/Cyberpunk-Design.

Der Spieler steuert ein futuristisches Raumschiff und kämpft gegen geometrisch gestaltete Viren, feindliche Drohnen und intelligente Sicherheitssysteme innerhalb eines digitalen Netzwerks.

Das Spiel trägt den Arbeitstitel:

NEON CORE
Das Spiel soll für eine Präsentation an einem Tag der offenen Tür eingesetzt werden. Besucher sollen ohne Vorkenntnisse sofort losspielen können.

Das Gameplay soll intuitiv, actionreich, optisch beeindruckend und leicht verständlich sein. Gleichzeitig soll es genügend Abwechslung, Herausforderungen und Fortschritt bieten, damit eine Spielrunde ungefähr 10 bis 20 Minuten unterhaltsam bleibt.

Besonderes Augenmerk liegt auf:

Einer professionellen Neon-Cyber-Ästhetik.
Flüssigen Animationen und einer hohen Bildwiederholrate.
Einem spielerischen Tutorial direkt während des Spielgeschehens.
Unterschiedlichen Gegnerformationen und Angriffsmustern.
Spektakulären, mehrphasigen Bosskämpfen.
Einem intuitiven Benutzerinterface.
Einer besucherfreundlichen Steuerung.
Einem jederzeit verfügbaren Neustart.
Einer lokalen Highscore-Verwaltung.
Das fertige Spiel muss vollständig funktionsfähig sein und darf keine Platzhalter, fehlenden Funktionen oder lediglich angedeuteten Mechaniken enthalten.

2. Entwicklungsumgebung und technische Grundlagen
2.1 Entwicklungsumgebung
Der gesamte Code wird in Visual Studio Code erstellt.

Das Spiel wird anschließend direkt über die lokale HTML-Datei im Webbrowser geöffnet.

Unterstützte Browser:

Google Chrome
Microsoft Edge
Mozilla Firefox
Es darf kein lokaler Webserver erforderlich sein.

2.2 Technische Anforderungen
Verwende ausschließlich:

HTML5
CSS3
Vanilla JavaScript
HTML5 Canvas API
Web Storage API (localStorage)
Folgende Dinge sind ausdrücklich nicht erlaubt:

Externe JavaScript-Bibliotheken.
Frameworks wie React, Vue oder Angular.
Externe CSS-Bibliotheken.
Externe Bilddateien.
Externe Audiodateien.
Externe Schriftarten.
Externe APIs.
Internetverbindungen während des Spielbetriebs.
Abhängigkeiten von einem lokalen Webserver.
Alle Grafiken, Animationen, Partikeleffekte, Explosionen und visuellen Elemente müssen mathematisch über die Canvas-2D-API erzeugt werden.

Das Spiel muss vollständig offline funktionieren.

2.3 Dateistruktur
Das gesamte Spiel muss in genau einer Datei umgesetzt werden:


text
NEON-CORE/
│
└── index.html
Die Datei index.html muss vollständig enthalten:

Die HTML-Struktur.
Den integrierten CSS-Code innerhalb eines <style>-Elements.
Den vollständigen JavaScript-Code innerhalb eines <script>-Elements.
Das Canvas-Element.
Das gesamte Benutzerinterface.
Die Spielmechanik.
Das Tutorial.
Alle Gegner und Bossgegner.
Das Partikelsystem.
Die Highscore-Verwaltung.
Die Neustartfunktion.
Der Code muss sauber strukturiert, sinnvoll kommentiert und nachvollziehbar aufgebaut sein.

Verwende sinnvolle JavaScript-Klassen oder logisch getrennte Funktionen für Spieler, Gegner, Projektile, Partikel, Bosse und Spielzustände.

3. Bildschirmaufbau und visuelles Design
3.1 Canvas-Größe und Positionierung
Das eigentliche Spielfeld soll im Hochformat dargestellt werden.

Vorgabe:

Canvas-Breite: 600 Pixel.
Canvas-Höhe: 800 Pixel.
Seitenverhältnis: 3:4.
Positionierung: horizontal mittig auf der Webseite.
Hintergrund der Webseite: sehr dunkel, vorzugsweise Schwarz oder dunkles Anthrazit.
Das Spielfeld soll einen klar erkennbaren Neon-Rahmen besitzen.

Das Canvas soll auch auf kleineren Bildschirmen möglichst vollständig sichtbar bleiben. Bei Bedarf darf es proportional skaliert werden, ohne das interne Seitenverhältnis zu verändern.

Die Spielmechanik muss unabhängig von der tatsächlichen CSS-Darstellungsgröße mit den internen Canvas-Koordinaten arbeiten.

3.2 Designrichtung
Das gesamte Spiel soll einen modernen, abstrakten Cyberpunk- und Neon-Look erhalten.

Visuelle Grundelemente:

Dunkler Hintergrund.
Schwarze und dunkelblaue Flächen.
Leuchtende Cyan-Elemente.
Türkise und grüne Spieler-Effekte.
Pinke und rote Gegner.
Violette Energieeffekte.
Leuchtende Umrandungen.
Geometrische Muster.
Dezente Rasterlinien.
Digitale Partikel.
Glowing-Effekte.
Pulsierende Animationen.
Die Farbgestaltung soll einen deutlichen Kontrast zwischen Spieler und Gegnern schaffen.

Farbkonzept
Spieler und eigene Projektile:

Cyan
Türkis
Neon-Grün
Weiß
Gegner und gefährliche Projektile:

Neon-Pink
Rot
Magenta
Orange
Bossgegner:

Violett
Dunkelrot
Magenta
Weiß
Wechselnde Phasenfarben
Hintergrund:

Schwarz
Dunkelblau
Dunkelviolett
3.3 Hintergrundanimation
Der Hintergrund soll nicht statisch sein.

Implementiere beispielsweise:

Langsam nach unten wandernde digitale Partikel.
Dezente Sternenanimationen.
Bewegte Rasterlinien.
Abstrakte geometrische Muster.
Gelegentliche Lichtimpulse.
Subtile Tiefenwirkung.
Der Hintergrund darf das eigentliche Gameplay nicht überlagern.

4. Spieler und Steuerung
4.1 Raumschiff
Der Spieler steuert ein futuristisches Raumschiff.

Das Raumschiff soll vollständig mit Canvas-Zeichenfunktionen erstellt werden.

Es soll optisch klar erkennbar sein und folgende Eigenschaften besitzen:

Symmetrische geometrische Grundform.
Leuchtende cyanfarbene Außenlinien.
Heller Energiekern.
Animierte Triebwerke.
Kleine Partikeleffekte bei Bewegung.
Leichte Animation im Leerlauf.
Das Raumschiff muss sich deutlich von den geometrischen Gegnern unterscheiden.

4.2 Bewegungssteuerung
Unterstützte Steuerung:


Taste	Funktion
Pfeil nach oben	Nach oben bewegen
Pfeil nach unten	Nach unten bewegen
Pfeil nach links	Nach links bewegen
Pfeil nach rechts	Nach rechts bewegen
W	Nach oben bewegen
A	Nach links bewegen
S	Nach unten bewegen
D	Nach rechts bewegen
SHIFT	Präzisionsmodus
X	EMP-Schockwelle
Rechtsklick	EMP-Schockwelle
Die Steuerung über WASD und Pfeiltasten muss gleichwertig funktionieren.

Das Raumschiff darf das Spielfeld nicht verlassen.

4.3 Automatisches Dauerfeuer
Das Raumschiff feuert automatisch nach vorne.

Der Spieler muss keine separate Feuertaste drücken.

Das Dauerfeuer soll kontinuierlich erfolgen, solange das Spiel aktiv ist.

Die Schussgeschwindigkeit und die Anzahl der Projektile sollen durch Power-ups verbessert werden können.

4.4 Präzisionsmodus durch SHIFT
Wenn der Spieler SHIFT gedrückt hält, wird der Präzisionsmodus aktiviert.

Folgende Effekte müssen gleichzeitig eintreten:

Die Fluggeschwindigkeit des Raumschiffs wird auf 50 % reduziert.
Der exakte Trefferpunkt des Spielers wird sichtbar.
Der Trefferpunkt wird als kleiner, leuchtender Punkt in der Mitte des Raumschiffs dargestellt.
Die Trefferpunktanzeige soll durch einen hellen Cyan- oder Weißton hervorgehoben werden.
Die Anzeige soll gut erkennbar, aber nicht störend sein.
Die tatsächliche Kollisions-Hitbox des Spielers muss sehr klein bleiben und sich auf den zentralen Punkt des Raumschiffs konzentrieren.

Die optische Größe des Raumschiffs darf nicht mit seiner tatsächlichen Trefferbox verwechselt werden.

Dadurch soll das Ausweichen zwischen engen Projektilmustern möglich sein.

5. EMP-Schockwelle und Bombenmechanik
Der Spieler besitzt eine begrenzte Anzahl an EMP-Schockwellen.

Startbestand:

3 EMP-Ladungen

5.1 Aktivierung
Die EMP-Schockwelle wird ausgelöst durch:

Taste X.
Rechtsklick mit der Maus.
Rechtsklick darf nicht gleichzeitig das normale Browser-Kontextmenü öffnen.

Das Spiel soll während eines Rechtsklicks keine ungewollte Browseraktion ausführen.

5.2 Wirkung der EMP-Schockwelle
Beim Auslösen der EMP-Schockwelle sollen folgende Effekte stattfinden:

Alle feindlichen Projektile auf dem Bildschirm werden entfernt.
Alle Gegner im Wirkungsbereich erhalten Flächenschaden.
Gegner in unmittelbarer Nähe des Spielers erhalten besonders starken Schaden.
Eine große kreisförmige Energiewelle breitet sich vom Raumschiff aus.
Die Energiewelle wird durch mehrere leuchtende Ringe visualisiert.
Partikel und Lichtblitze verstärken den Effekt.
Ein kurzer Screen Shake sorgt für zusätzliches Feedback.
Die verbleibende EMP-Anzahl wird im UI aktualisiert.
Die EMP-Schockwelle muss eine klar erkennbare, spektakuläre Animation besitzen.

Es darf keine EMP-Ladung verbraucht werden, wenn der Spieler keine Ladung mehr besitzt.

Die EMP-Anzeige soll bei null Ladungen optisch deutlich zeigen, dass die Fähigkeit momentan nicht verfügbar ist.

6. Interaktives Onboarding-Tutorial
Das Tutorial ist eine der wichtigsten Funktionen des Spiels.

Besucher sollen die Steuerung innerhalb der ersten 30 Sekunden spielerisch lernen, ohne vor Spielbeginn eine lange Anleitung lesen zu müssen.

Das Tutorial muss direkt in das aktive Spielgeschehen integriert werden.

Es besteht aus drei aufeinander aufbauenden Schritten.

Jeder Schritt soll optisch hervorgehoben und durch kurze, gut lesbare Erklärungen begleitet werden.

Die Hinweise dürfen das eigentliche Gameplay nicht unnötig verdecken.

6.1 Tutorial-Schritt 1 – Bewegung
Direkt nach dem Spielstart erscheint im oberen Bereich des Spielfelds ein gut lesbares Hinweis-Banner.

Anzeigetext:

„Bewege dein Schiff mit den Pfeiltasten oder WASD“

Anforderungen:

Der Hinweis erscheint unmittelbar nach dem Spielstart.
Das Banner besitzt einen dunklen, halbtransparenten Hintergrund.
Die Schrift ist hell und gut lesbar.
Der Text wird durch einen dezenten Neon-Rahmen hervorgehoben.
Der Hinweis darf die Spielfigur nicht verdecken.
Sobald der Spieler eine gültige Bewegungstaste drückt, beginnt das Banner sanft auszublenden.
Das Tutorial wechselt anschließend automatisch zu Schritt 2.
Die Bewegung muss sofort auf die Eingabe reagieren.

6.2 Tutorial-Schritt 2 – Präzisionsmodus
Nach der ersten Bewegung erscheint eine kleine Welle langsamer feindlicher Projektile.

Die Projektile sollen gut sichtbar und relativ langsam sein.

Sobald diese Projektile in die Nähe des Spielers gelangen, wird das Spiel automatisch pausiert.

Während dieser Pause:

Das Spielfeld wird leicht abgedunkelt.
Ein leuchtender Spotlight-Kreis wird um das eigene Raumschiff gelegt.
Das Raumschiff bleibt klar sichtbar.
Der Rest des Spielfelds wird optisch zurückgenommen.
Ein erklärendes Textfeld erscheint direkt neben dem Spieler.
Anzeigetext:

„Halte SHIFT gedrückt, um abzubremsen und deinen exakten Trefferpunkt (Kern) sichtbar zu machen!“

Der Spotlight-Kreis soll den Spieler optisch in den Mittelpunkt stellen.

Das Textfeld soll gut lesbar sein und sich dem verfügbaren Platz anpassen.

Das Spiel bleibt vollständig pausiert, bis der Spieler SHIFT drückt.

Sobald SHIFT gedrückt wird:

Der Präzisionsmodus wird aktiviert.
Der Trefferpunkt wird sichtbar.
Die Erklärung blendet aus.
Das Spiel wird fortgesetzt.
Das Tutorial wechselt zu Schritt 3.
Wichtig: Die Pause darf nicht versehentlich durch andere Tastatureingaben aufgehoben werden.

6.3 Tutorial-Schritt 3 – EMP-Schockwelle
Im dritten Schritt erscheint ein schwerer Gegner.

Dieser Gegner blockiert einen großen Teil des Bildschirms und erzeugt eine dichte Projektilwand.

Die Projektilwand soll beeindruckend aussehen, aber während dieses Tutorials keine unfairen oder unvermeidbaren Treffer verursachen.

Sobald die gefährliche Situation erreicht wird, pausiert das Spiel erneut automatisch.

Der Bildschirm wird leicht abgedunkelt.

Ein Spotlight-Fokus wird auf zwei Bereiche gelegt:

Das eigene Raumschiff.
Die EMP-Anzeige im Benutzerinterface.
Ein erklärender Text wird angezeigt.

Anzeigetext:

„Drücke X oder Rechtsklick für eine EMP-Schockwelle, die alle feindlichen Schüsse auflöst!“

Das Spiel bleibt pausiert, bis der Spieler X drückt oder einen Rechtsklick ausführt.

Nach der Eingabe:

Die EMP-Schockwelle wird ausgelöst.
Alle feindlichen Projektile werden entfernt.
Die EMP-Anzahl wird um eine Ladung reduziert.
Der schwere Gegner erhält Flächenschaden.
Eine eindrucksvolle EMP-Animation wird abgespielt.
Das Tutorial wird abgeschlossen.
Das reguläre Spiel beginnt.
Die verbleibenden EMP-Ladungen sollen korrekt angezeigt werden.

6.4 Allgemeine Tutorial-Anforderungen
Das Tutorial soll zuverlässig funktionieren.

Insbesondere:

Keine doppelten Tutorial-Schritte.
Keine unbeabsichtigten Pausenzustände.
Keine verlorenen Tastatureingaben.
Keine ungewollten EMP-Auslösungen.
Keine Projektile, die während einer Tutorial-Pause weiterlaufen.
Keine Gegnerbewegungen während einer Pause.
Keine Mehrfachausführung eines Tutorial-Schrittes.
Verwende ein nachvollziehbares Tutorial-State-System.

Beispielsweise:


javascript
tutorialStep = 0;
tutorialStep = 1;
tutorialStep = 2;
tutorialStep = 3;
Die konkreten Zustände können sinnvoll erweitert werden.

7. Spielablauf und allgemeine Gameplay-Mechaniken
7.1 Spieldauer
Das Spiel soll auf Spielrunden von ungefähr 10 bis 20 Minuten ausgelegt sein.

Die Schwierigkeit soll schrittweise ansteigen.

Es soll kein extrem schwieriger Start entstehen, da viele Besucher das Spiel zum ersten Mal ausprobieren werden.

Der Spieler soll zunächst ein Erfolgserlebnis haben und anschließend zunehmend gefordert werden.

7.2 Spielzustände
Implementiere ein sauberes Spielzustands-System.

Mindestens erforderlich sind:

Startbildschirm.
Aktives Spiel.
Tutorial.
Tutorial-Pause.
Bosskampf.
Spieler getroffen.
Game Over.
Highscore-Anzeige.
Neustart.
Die einzelnen Zustände müssen klar voneinander getrennt sein.

7.3 Schwierigkeitsskalierung
Mit zunehmender Spielzeit sollen:

Gegner schneller werden.
Gegner häufiger erscheinen.
Gegner mehr Lebenspunkte erhalten.
Projektilmuster komplexer werden.
Bossgegner anspruchsvoller werden.
Gegnerformationen abwechslungsreicher werden.
Die Schwierigkeit muss kontrolliert steigen.

Es darf nicht passieren, dass die Anzahl der Projektile so hoch wird, dass das Spiel unspielbar wird oder die Performance stark einbricht.

8. Gegnerdesign und Gegnerwellen
Es sollen unterschiedliche geometrische Gegner existieren.

Alle Gegner werden ausschließlich mit Canvas-Zeichenfunktionen erstellt.

Jeder Gegnertyp soll eine eigene Form, Farbe, Bewegung und Angriffsmethode besitzen.

8.1 Drohnen
Optische Gestaltung:

Kleine geometrische Flugobjekte.
Rauten, Dreiecke oder Sechsecke.
Leuchtend pinke oder rote Außenlinien.
Animierte Innenstrukturen.
Verhalten:

Bewegen sich in Formation.
Können leicht ausweichen.
Feuern einzelne gezielte Projektile.
Können in Gruppen auftreten.
8.2 Virus-Gegner
Optische Gestaltung:

Abstrakte Virusformen.
Geometrische Spitzen.
Rotierende Elemente.
Magenta- und Violetttöne.
Verhalten:

Bewegen sich in unregelmäßigen Bahnen.
Können mehrere Projektile gleichzeitig abfeuern.
Haben unterschiedliche Geschwindigkeiten.
Können gelegentlich ihre Bewegungsrichtung ändern.
8.3 Schwere Sicherheitssysteme
Optische Gestaltung:

Größere geometrische Körper.
Mehrere leuchtende Außenringe.
Dunkler Kern.
Rote oder violette Energieelemente.
Verhalten:

Mehr Lebenspunkte.
Langsamere Bewegung.
Stärkere Projektilangriffe.
Flächige Angriffsmuster.
8.4 Gegnerformationen
Implementiere unterschiedliche Formationen:

Horizontale Reihen.
V-Formationen.
Diagonale Angriffe.
Kreisformationen.
Wellenbewegungen.
Gemischte Formationen aus unterschiedlichen Gegnertypen.
Die Formationen sollen regelmäßig wechseln.

Die Spieler sollen nicht immer mit denselben Angriffen konfrontiert werden.

9. Feindliche Projektilsysteme
Die Gegner verwenden geometrische Schussmuster.

Die Projektile müssen visuell klar von den eigenen cyanfarbenen Projektilen unterscheidbar sein.

Gefahrenfarbe:

Pink.
Rot.
Magenta.
Orange.
Eigene Projektile:

Cyan.
Türkis.
Grün.
Weiß.
9.1 Fächerangriffe
Ein Gegner schießt mehrere Projektile gleichzeitig in unterschiedliche Richtungen.

Die Projektile bilden einen klar erkennbaren Fächer.

Der Winkel und die Anzahl der Projektile können je nach Gegnertyp variieren.

9.2 Zielschüsse
Ein Gegner richtet seinen Angriff auf die aktuelle Position des Spielers aus.

Das Projektil fliegt anschließend in Richtung der beim Abschuss berechneten Spielerposition.

Die Zielschüsse sollen erkennbar sein und dem Spieler ausreichend Reaktionszeit geben.

9.3 Kreiswellen
Ein Gegner schießt mehrere Projektile gleichzeitig in einem vollständigen Kreis ab.

Die Projektile bewegen sich radial nach außen.

Die Kreiswellen können durch mehrere zeitlich versetzte Angriffsringe erweitert werden.

9.4 Allgemeine Anforderungen
Jedes Projektil benötigt:

Position.
Bewegungsrichtung.
Geschwindigkeit.
Größe.
Farbe.
Kollisionsprüfung.
Entfernen außerhalb des Spielfelds.
Die Projektilverwaltung muss performant umgesetzt werden.

Projektile außerhalb des sichtbaren Spielfelds sollen automatisch entfernt werden.

10. Bosskämpfe und mehrphasige Angriffssysteme
Bosskämpfe sind ein zentraler Bestandteil des Spiels.

Alle drei Minuten soll ein großer System-Boss erscheinen.

Der Bosskampf soll sich deutlich von normalen Gegnerwellen unterscheiden.

Die Ankunft eines Bosses muss durch eine visuelle Warnung angekündigt werden.

Beispiel:

„WARNING – SYSTEM BOSS DETECTED“

Der Hintergrund darf während eines Bosskampfes optisch intensiver werden.

10.1 Boss-Typen
Implementiere mindestens zwei unterschiedliche Bossgegner.

Boss 1 – Firewall-Core
Optik:

Großer geometrischer Kern.
Mehrere rotierende Ringe.
Violette und rote Energieelemente.
Pulsierender Innenkern.
Leuchtende Außenkonturen.
Angriffe:

Rotierende Projektilspiralen.
Fächerangriffe.
Kreisförmige Projektilwellen.
Boss 2 – Mainframe-Wächter
Optik:

Großer digitaler Wächter.
Mehrere geometrische Ebenen.
Dunkler Kern.
Rote und magentafarbene Energieflächen.
Animierte Außenstrukturen.
Angriffe:

Pulsierende Projektilringe.
Mehrere gezielte Schussserien.
Wellenförmige Angriffsmuster.
Kombinationen aus verschiedenen Projektilarten.
Die Bosse sollen unterschiedliche Bewegungen und Angriffsmuster besitzen.

10.2 Lebensleiste
Während eines Bosskampfes erscheint eine große Lebensleiste am oberen Bildschirmrand.

Die Lebensleiste soll:

Gut sichtbar sein.
Den Namen des Bosses anzeigen.
Den aktuellen Lebensstand darstellen.
Eine klare Farbgebung besitzen.
Bei Schaden animiert zurückgehen.
Zusätzlich kann ein Prozentwert dargestellt werden.

10.3 Bossphasen
Jeder Boss besitzt drei unterschiedliche Angriffsphasen.

Die Phasenwechsel erfolgen automatisch bei:

66 % der Lebenspunkte.
33 % der Lebenspunkte.
Phase 1 – Standardangriffe

Der Boss verwendet seine grundlegenden Angriffsmuster.

Phase 2 – Erhöhte Bedrohung

Ab 66 % Lebenspunkten:

Höhere Angriffsgeschwindigkeit.
Neue Projektilmuster.
Mehr Projektile.
Intensivere visuelle Effekte.
Geänderte Farbgebung.
Phase 3 – Kritischer Zustand

Ab 33 % Lebenspunkten:

Deutlich aggressivere Angriffe.
Rotierende Spiralen.
Mehrere Projektilwellen.
Pulsierende Ringe.
Kombinationen verschiedener Angriffsmuster.
Stärkere visuelle Effekte.
Die Phasenwechsel sollen durch kurze Animationen und eine optische Warnung erkennbar sein.

10.4 Boss-Niederlage
Wird ein Boss besiegt:

Eine große Explosion wird ausgelöst.
Zahlreiche Partikel entstehen.
Ein kurzer Screen Shake wird aktiviert.
Der Boss wird vollständig entfernt.
Der Spieler erhält einen hohen Punktebonus.
Der Spieler erhält entweder ein Extra-Leben oder eine zusätzliche EMP-Ladung.
Die Belohnung soll sinnvoll zwischen Extra-Leben und EMP-Ladung wechseln oder anhand einer nachvollziehbaren Spielregel vergeben werden.

Die Bossbelohnung darf nicht mehrfach für denselben Boss vergeben werden.

Nach dem Bosskampf beginnt wieder eine normale Gegnerwelle.

Der nächste Boss soll entsprechend dem zeitlichen Spielverlauf erscheinen.

11. Upgrades und Power-ups
Besiegte Gegner können kleine Energie-Kerne hinterlassen.

Diese Energie-Kerne fallen nach dem Besiegen eines Gegners mit einer kurzen Animation in das Spielfeld.

Die Kerne sollen leuchtend cyan, grün oder violett gestaltet werden.

Sie müssen deutlich erkennbar sein.

11.1 Upgrade-Typen
Implementiere mindestens zwei unterschiedliche Power-ups.

Power-up 1 – Waffenverstärkung
Erhöht die Schusskraft des Spielers.

Mögliche Verbesserungen:

Mehr Schussbahnen.
Zusätzliche parallele Projektile.
Größere Schussbreite.
Erhöhter Schaden.
Der aktuelle Power-Level wird im UI angezeigt.

Power-up 2 – Bonuspunkte
Der Spieler erhält zusätzliche Punkte.

Der Bonus soll optisch durch eine kurze Anzeige wie beispielsweise +500 dargestellt werden.

11.2 Upgrade-System
Die Power-ups sollen vom Spieler eingesammelt werden können, indem das Raumschiff sie berührt.

Die Upgrade-Verwaltung muss nachvollziehbar umgesetzt werden.

Der Power-Level darf nicht unbegrenzt steigen.

Es soll eine sinnvolle Obergrenze geben, damit die Spielbalance erhalten bleibt.

12. Trefferfeedback, Partikel und visuelle Effekte
Das Spiel soll ein hochwertiges visuelles Feedback bieten.

Alle Effekte werden ausschließlich mit der Canvas-2D-API erzeugt.

12.1 Partikelsystem
Implementiere ein universell einsetzbares Partikelsystem.

Partikel sollen verwendet werden für:

Treffer auf Gegner.
Zerstörung von Gegnern.
Boss-Explosionen.
EMP-Schockwellen.
Power-up-Aufnahmen.
Spielerbewegungen.
Triebwerkseffekte.
Jedes Partikel soll Eigenschaften wie Position, Geschwindigkeit, Lebensdauer, Größe und Farbe besitzen.

Die Partikel müssen sich mit der Zeit ausblenden und automatisch entfernt werden.

12.2 Explosionen
Explosionen sollen aus mehreren Partikeln und Lichtimpulsen bestehen.

Bei normalen Gegnern sollen kleinere Explosionen entstehen.

Bei Bossgegnern soll eine deutlich größere Explosion mit mehreren Effektwellen entstehen.

12.3 Screen Shake
Ein kurzer Bildschirm-Wackeleffekt soll ausgelöst werden bei:

EMP-Schockwellen.
Boss-Explosionen.
Besonders starken Treffern.
Der Effekt soll kurz und kontrolliert sein.

Das Wackeln darf die Bedienbarkeit nicht beeinträchtigen.

12.4 Glow-Effekte
Verwende die Canvas-Eigenschaften wie:

shadowBlur
shadowColor
globalAlpha
globalCompositeOperation
Die Effekte sollen gezielt eingesetzt werden, damit die Darstellung hochwertig bleibt und nicht zu überladen wirkt.

13. Benutzerinterface (UI)
Das Benutzerinterface soll klar strukturiert, modern und gut lesbar sein.

Es soll alle wichtigen Informationen anzeigen, ohne zu viel Platz vom eigentlichen Spielfeld einzunehmen.

Folgende Informationen müssen dauerhaft sichtbar sein:

13.1 Schild-Energie / Leben
Startwert:

5 Leben

Die Leben können durch Symbole, kleine Raumschiffe oder leuchtende Energieanzeigen dargestellt werden.

Bei einem Treffer soll das UI kurz visuell reagieren.

Der Spieler soll bei null Leben in den Game-Over-Zustand wechseln.

13.2 EMP-Ladungen
Startwert:

3 EMP-Ladungen

Die Anzahl soll gut erkennbar dargestellt werden.

Die Anzeige soll sich bei Verbrauch und Aufladung sofort aktualisieren.

13.3 Power-Level
Zeige den aktuellen Waffen-Level an.

Beispiel:

POWER LVL 03

Die Anzeige soll bei einem Upgrade kurz aufleuchten.

13.4 Spielzeit
Zeige die bisherige Spielzeit an.

Format:

MM:SS

Die Zeit soll während des Spiels fortlaufend aktualisiert werden.

Während Tutorial-Pausen und anderen echten Spielpausen darf die Spielzeit nicht weiterlaufen.

13.5 Punktestand
Zeige den aktuellen Punktestand gut sichtbar an.

Beispiel:

SCORE 012500

Die Punkte werden für besiegte Gegner, eingesammelte Boni und Bosskämpfe vergeben.

Bei größeren Punktgewinnen kann eine kurze animierte Punkteanzeige erscheinen.

13.6 Boss-Lebensleiste
Während eines Bosskampfes wird zusätzlich eine große Boss-Lebensleiste am oberen Rand angezeigt.

Außerhalb von Bosskämpfen soll diese Anzeige ausgeblendet sein.

14. Highscore-System
Das Spiel benötigt eine lokale Highscore-Verwaltung.

Verwende dafür die Browser-Technologie localStorage.

Es sollen die fünf besten Ergebnisse gespeichert werden.

14.1 Anforderungen
Speichere:

Die erreichte Punktzahl.
Die Platzierung.
Optional das Datum des Ergebnisses.
Die Top-5-Liste muss nach Punktzahl sortiert sein.

Nur die fünf besten Ergebnisse sollen dauerhaft gespeichert werden.

Die Highscores müssen auch nach einem Schließen und erneuten Öffnen des Browsers erhalten bleiben.

Die Speicherung muss ohne Internetverbindung funktionieren.

14.2 Highscore-Anzeige
Die Top-5-Highscores sollen auf dem Startbildschirm oder im Game-Over-Bildschirm dargestellt werden.

Die Darstellung soll zum Neon-Design passen.

Die aktuelle Bestleistung soll optisch hervorgehoben werden.

14.3 Fehlerbehandlung
Wenn localStorage nicht verfügbar ist oder ein gespeicherter Datensatz fehlerhaft ist, darf das Spiel nicht abstürzen.

In diesem Fall soll mit einer leeren Highscore-Liste weitergespielt werden.

15. Startbildschirm und Game-Over-Bildschirm
15.1 Startbildschirm
Beim Öffnen der HTML-Datei soll ein ansprechender Startbildschirm erscheinen.

Er soll folgende Elemente enthalten:

Den Spieltitel NEON CORE.
Einen kurzen Untertitel.
Einen deutlich sichtbaren Start-Button.
Eine kompakte Steuerungsübersicht.
Die Top-5-Highscores.
Einen animierten Neon-Hintergrund.
Beispiel für den Untertitel:

SYSTEM DEFENSE PROTOCOL – READY

Der Start-Button soll klar erkennbar sein.

Nach dem Start beginnt das Tutorial.

15.2 Game-Over-Bildschirm
Wenn der Spieler alle fünf Leben verloren hat, erscheint ein Game-Over-Bildschirm.

Dieser soll folgende Informationen anzeigen:

GAME OVER
Erreichte Punktzahl.
Überlebte Spielzeit.
Erreichter Power-Level.
Besiegte Bosse.
Aktueller Highscore-Rang.
Top-5-Highscores.
Der Game-Over-Bildschirm soll visuell zum Spiel passen.

16. Besucherfreundlicher Neustart / Reset
Außerhalb des Canvas muss ein gut sichtbarer Button platziert werden.

Beschriftung:

„Neues Spiel / Reset“

Dieser Button ist für den Einsatz am Tag der offenen Tür besonders wichtig.

Besucher sollen jederzeit unkompliziert eine neue Runde beginnen können.

16.1 Funktion
Bei einem Klick auf den Button:

Das aktuelle Spiel wird vollständig beendet.
Alle Gegner werden entfernt.
Alle feindlichen Projektile werden entfernt.
Alle eigenen Projektile werden entfernt.
Alle Partikel werden entfernt.
Der Boss wird entfernt.
Aktuelle Explosionen werden zurückgesetzt.
Die Bildschirm-Wackelanimation wird zurückgesetzt.
Die Spielzeit wird zurückgesetzt.
Der Punktestand wird zurückgesetzt.
Die Leben werden wieder auf 5 gesetzt.
Die EMP-Ladungen werden wieder auf 3 gesetzt.
Der Power-Level wird zurückgesetzt.
Das Tutorial wird auf den Anfangszustand zurückgesetzt.
Alle Spielvariablen werden korrekt initialisiert.
Anschließend beginnt eine neue Spielrunde mit dem Startbildschirm oder direkt mit dem Tutorial.

Die Highscore-Liste darf durch einen normalen Neustart nicht gelöscht werden.

16.2 Zuverlässigkeit
Der Reset-Button muss jederzeit funktionieren.

Auch wenn sich das Spiel gerade:

Im Tutorial befindet.
In einer Tutorial-Pause befindet.
In einem Bosskampf befindet.
Im Game-Over-Zustand befindet.
Während einer Explosion befindet.
Es dürfen keine alten Gegner, Projektile oder Partikel aus vorherigen Spielrunden zurückbleiben.

Es dürfen keine mehrfach gestarteten Game-Loops entstehen.

17. Technische Umsetzung und Performance
Die technische Qualität ist besonders wichtig, da das Spiel über längere Zeit bei einer öffentlichen Veranstaltung laufen soll.

17.1 Game Loop
Verwende requestAnimationFrame() für den Haupt-Game-Loop.

Die Spiellogik soll möglichst unabhängig von der Bildwiederholrate funktionieren.

Nutze eine zeitbasierte Bewegungsberechnung mit Delta-Time.

Dadurch soll das Spiel bei unterschiedlichen Monitoren und Bildwiederholraten möglichst gleich schnell laufen.

17.2 Kollisionserkennung
Implementiere nachvollziehbare Kollisionsprüfungen für:

Spieler gegen feindliche Projektile.
Spieler gegen Gegner.
Eigene Projektile gegen Gegner.
EMP gegen Gegner.
Spieler gegen Power-ups.
Die Spieler-Hitbox muss beim Präzisionsmodus mit dem tatsächlichen zentralen Trefferpunkt übereinstimmen.

17.3 Speicherverwaltung
Alle nicht mehr benötigten Objekte müssen aus den jeweiligen Arrays entfernt werden.

Das betrifft insbesondere:

Gegner.
Projektile.
Partikel.
Power-ups.
Explosionseffekte.
Es dürfen keine dauerhaft anwachsenden Arrays entstehen.

17.4 Eingabeverarbeitung
Verwende geeignete Event-Listener für:

keydown
keyup
contextmenu
Tastatureingaben müssen zuverlässig erkannt werden.

Bei Fokusverlust des Browserfensters soll das Spiel sinnvoll pausieren oder Eingaben sicher zurücksetzen, damit keine Taste ungewollt dauerhaft aktiv bleibt.

17.5 Fehlerfreiheit
Achte besonders auf:

Keine JavaScript-Syntaxfehler.
Keine undefinierten Variablen.
Keine doppelten Event-Listener.
Keine mehrfachen Game-Loops.
Keine fehlerhaften Spielzustandswechsel.
Keine Projektile, die während einer Pause weiterlaufen.
Keine versehentlichen Mehrfachauslösungen von EMP.
Keine Probleme beim Neustart.
Keine Fehler bei leerem localStorage.
Keine unnötigen Performance-Einbrüche.
18. Spielbalance und Besucherfreundlichkeit
Das Spiel ist nicht ausschließlich für erfahrene Gamer gedacht.

Es wird von Besuchern eines Tages der offenen Tür ausprobiert, darunter auch Personen ohne Arcade-Spielerfahrung.

Daher gelten folgende Designgrundsätze:

Die ersten Sekunden müssen leicht verständlich sein.
Das Tutorial muss die wichtigsten Fähigkeiten vermitteln.
Der Spieler startet mit fünf Leben.
Drei EMP-Ladungen ermöglichen einen großzügigen Einstieg.
Gegner müssen gut sichtbar sein.
Feindliche Projektile müssen sich deutlich vom Hintergrund abheben.
Die Hitbox des Spielers muss klein sein.
Der Präzisionsmodus muss eine echte Hilfe darstellen.
Bosskämpfe sollen spektakulär, aber fair sein.
Power-ups sollen regelmäßig kleine Erfolgserlebnisse ermöglichen.
Die Schwierigkeit soll langsam und nachvollziehbar steigen.
Game Over darf nicht zu schnell eintreten.
Das Spiel soll motivieren, eine weitere Runde zu starten.

19. Grafische Qualität und Präsentationsanspruch
Das fertige Spiel soll nicht wie ein einfaches technisches Beispiel oder ein unfertiger Prototyp aussehen.

Es soll einen möglichst professionellen Eindruck vermitteln.

Besonders wichtig sind:

Ein hochwertiger Startbildschirm.
Ein klar erkennbares futuristisches Raumschiff.
Individuelle geometrische Gegner.
Flüssige Bewegungsanimationen.
Hochwertige Neon- und Glow-Effekte.
Spektakuläre EMP-Animationen.
Mehrphasige Bosskämpfe.
Ein modernes HUD.
Animierte Treffer- und Explosionseffekte.
Ein professioneller Game-Over-Bildschirm.
Das Design soll sich an modernen Arcade-Shootern orientieren, aber eine eigene visuelle Identität besitzen.

Alle grafischen Elemente müssen vollständig programmatisch erstellt werden.

20. Vollständige Abnahmekriterien
Bevor der Code als fertig betrachtet wird, müssen sämtliche folgenden Punkte erfüllt sein.

Technische Anforderungen
Eine einzige index.html-Datei.
HTML, CSS und JavaScript vollständig integriert.
Keine externen Bibliotheken.
Keine externen Bilddateien.
Keine externen Audiodateien.
Keine Internetverbindung erforderlich.
Direktes Öffnen im Browser möglich.
Canvas mit 600 × 800 Pixeln.
Responsive Skalierung ohne Verzerrung.
Verwendung von requestAnimationFrame().
Zeitbasierte Bewegungsberechnung.
Spieler und Steuerung
Raumschiff vollständig mit Canvas gezeichnet.
Steuerung über Pfeiltasten.
Steuerung über WASD.
Automatisches Dauerfeuer.
SHIFT reduziert die Geschwindigkeit um 50 %.
SHIFT zeigt den exakten Trefferpunkt.
Spieler kann das Spielfeld nicht verlassen.
Kollisions-Hitbox ist zentral und klein.
Tutorial
Schritt 1 zeigt den Bewegungshinweis.
Bewegung blendet den ersten Hinweis aus.
Schritt 2 erzeugt langsame Projektile.
Spiel pausiert automatisch vor den Projektilen.
Spotlight-Kreis hebt das Raumschiff hervor.
Erklärung für SHIFT erscheint.
Spiel läuft erst nach SHIFT weiter.
Schritt 3 erzeugt einen schweren Gegner.
Schwere Projektilwand wird angezeigt.
Spiel pausiert erneut.
Spotlight zeigt Schiff und EMP-Anzeige.
Erklärung für X oder Rechtsklick erscheint.
EMP wird nach der Eingabe ausgelöst.
Tutorial wird korrekt abgeschlossen.
Reguläres Spiel beginnt anschließend.
EMP-System
Drei EMP-Ladungen zu Spielbeginn.
Aktivierung mit X.
Aktivierung mit Rechtsklick.
Browser-Kontextmenü wird verhindert.
Feindliche Projektile werden entfernt.
Gegner erhalten Flächenschaden.
Kreisförmige Energiewelle.
Partikel und Lichtimpulse.
Screen Shake.
Korrekte Aktualisierung der EMP-Anzeige.
Keine Verwendung ohne verfügbare Ladung.
Gegner und Projektile
Unterschiedliche Drohnentypen.
Unterschiedliche Virustypen.
Schwere Sicherheitssysteme.
Unterschiedliche Gegnerformationen.
Fächerangriffe.
Zielschüsse.
Kreiswellen.
Steigende Schwierigkeit.
Eindeutige Farbunterscheidung zwischen Spieler- und Gegnerprojektilen.
Bosskämpfe
Boss erscheint alle drei Minuten.
Mindestens zwei unterschiedliche Bossdesigns.
Boss-Warnmeldung.
Boss-Lebensleiste.
Boss-Name wird angezeigt.
Phase 1.
Phase 2 ab 66 % Lebenspunkten.
Phase 3 ab 33 % Lebenspunkten.
Unterschiedliche Angriffsmuster.
Rotierende Spiralen.
Pulsierende Projektilringe.
Wellenförmige Angriffe.
Große Boss-Explosion.
Punktebonus.
Extra-Leben oder EMP-Ladung.
Keine doppelte Bossbelohnung.
Upgrades und Feedback
Energie-Kerne fallen von besiegten Gegnern.
Waffenverstärkung.
Mehrere Schussbahnen.
Bonuspunkte.
Power-Level-Anzeige.
Partikeleffekte.
Explosionen.
Trefferfeedback.
Screen Shake.
Benutzerinterface
Fünf Leben zu Spielbeginn.
Drei EMP-Ladungen zu Spielbeginn.
Power-Level.
Spielzeit im Format MM:SS.
Punktestand.
Boss-Lebensleiste.
Startbildschirm.
Game-Over-Bildschirm.
Top-5-Highscores.
Speicherung und Neustart
Highscores über localStorage.
Top fünf Ergebnisse werden gespeichert.
Ergebnisse werden korrekt sortiert.
Daten bleiben nach Browserneustart erhalten.
Fehlerbehandlung für localStorage.
Sichtbarer Button „Neues Spiel / Reset“ außerhalb des Canvas.
Vollständiger Reset aller Spielvariablen.
Highscores bleiben beim Reset erhalten.
Neustart funktioniert in jedem Spielzustand.
Keine mehrfachen Game-Loops nach Neustart.
21. Anforderungen an die Ausgabe des Codes
Erstelle jetzt den vollständigen Quellcode für das Spiel.

WICHTIG:

Liefere den vollständigen Inhalt der Datei index.html.

Der Code muss:

Sofort lauffähig sein.
Vollständig sein.
Alle oben beschriebenen Funktionen enthalten.
Keine Platzhalter enthalten.
Keine ausgelassenen Funktionen enthalten.
Keine verkürzten Implementierungen enthalten.
Keine externen Abhängigkeiten benötigen.
Sauber kommentiert sein.
Logisch strukturiert sein.
Verzichte auf vereinfachte Demo-Versionen.

Implementiere tatsächlich alle beschriebenen Spielmechaniken.

Wenn der Code sehr lang wird, darfst du ihn nicht aus Platzgründen verkürzen oder Funktionen weglassen. Teile die Ausgabe stattdessen in eindeutig gekennzeichnete, aufeinanderfolgende Codeabschnitte auf, die anschließend vollständig zu einer einzigen index.html zusammengefügt werden können.

Die Abschnitte müssen syntaktisch zusammenpassen.

Es dürfen keine doppelten HTML-Grundstrukturen oder mehrfachen Script-Tags entstehen.

Prüfe vor der endgültigen Ausgabe insbesondere:

Ob das Spiel direkt im Browser startet.
Ob alle Tastatureingaben funktionieren.
Ob das Tutorial vollständig durchgespielt werden kann.
Ob die EMP-Schockwelle funktioniert.
Ob Gegner und Projektile korrekt erzeugt werden.
Ob Bossphasen korrekt wechseln.
Ob Bossbelohnungen korrekt vergeben werden.
Ob Highscores dauerhaft gespeichert werden.
Ob der Reset sämtliche Spielzustände korrekt zurücksetzt.
Ob während des gesamten Spielverlaufs keine JavaScript-Fehler auftreten.
Das Endergebnis soll ein vollständiges, professionell gestaltetes und präsentationsfähiges Arcade-Spiel sein.

22. Credits
Projekt und Auftraggeber: Kerschbaumer Raphael

Spieltitel: NEON CORE

Projektziel: Entwicklung eines eigenständigen, vollständig offlinefähigen HTML5-Arcade-Shooters für die Präsentation am Tag der offenen Tür.

Die Credits sollen dezent im Startbildschirm oder im unteren Bereich der Spieloberfläche integriert werden.

© 2026 Kerschbaumer Raphael

ENDE DES ENTWICKLUNGSAUFTRAGS