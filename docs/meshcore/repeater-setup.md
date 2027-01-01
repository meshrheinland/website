# Repeater-Setup

Ein Repeater erweitert die Reichweite des MeshCore-Netzwerks, indem er Nachrichten weiterleitet. Diese Anleitung erklärt die wichtigsten Einstellungen für den Betrieb eines Repeaters.

:::warning[Nur für Infrastruktur]
Repeater sind für unbemannten Betrieb gedacht. Für normale Nutzung flashe die **Companion**-Firmware!
:::

## CLI Cheat Sheet

Alle Befehle zum Konfigurieren eines Repeaters auf einen Blick. Eingabe über die serielle Console im [MeshCore Flasher](https://flasher.meshcore.io/) nach dem Flashen.

```bash
set name DE-NW Bonn-Beuel
set owner.info Bernd aus Beuel
set lat 50.73597
set lon 7.11093
password MySecret

set radio 869.618,62.5,8,8
set dutycycle 10

set advert.interval 230
set flood.advert.interval 50

set txdelay 0.5
set direct.txdelay 0.3
set rxdelay 0

set multi.acks 1

set path.hash.mode 1
set loop.detect minimal

# Weiter: Regionen konfigurieren (siehe unten)
```

:::info
Nach allen Änderungen den Repeater neu starten: `reboot`
:::

Abschließend die Regionen konfigurieren: [Welche Regionen passen zu meinem Repeater?](regionen#welche-regionen-passen-zu-meinem-repeater)

## Konfiguration über Web-Interface

Nach dem Flashen kannst du deinen Repeater über die Web-Oberfläche konfigurieren:

1. Verbinde den Repeater per USB mit deinem Computer
2. Öffne https://config.meshcore.io
3. Klicke auf "Connect" und wähle das Gerät aus

![MeshCore Repeater Konfiguration](/img/meshcore/repeater-config.png)

### Wichtige Einstellungen

#### Name & Standort

**Name**: Wähle einen aussagekräftigen Namen (z.B. "DE-NW Bonn-Beuel")

**Latitude / Longitude**:

:::warning[Standort & Privatsphäre]
Überlege dir genau, welche Position du angibst. Ein Versatz von einigen Metern mit ähnlichen topologischen Eigenschaften schützt deine Privatsphäre, ohne die Netzwerk-Übersicht zu beeinträchtigen.
:::

#### Zugriffskontrolle

**Guest password**:

:::tip[Offener Zugang empfohlen]
Lasse das Feld **leer**, damit sich jeder ohne Passwort anmelden kann. Dies fördert die offene Nutzung des Mesh-Netzwerks.
:::

**New Admin password**: Setze ein Admin-Passwort, um deinen Repeater vor ungewollten Änderungen zu schützen.

#### Radio-Einstellungen (Rheinland-Standard)

**Preset**: EU/UK (Narrow)

Die Radio-Parameter sollten automatisch korrekt gesetzt sein:
- **Frequency**: 869.618 MHz
- **Bandwidth**: 62.5 kHz
- **Spreading Factor**: 8
- **Coding Rate**: 8
- **TX Power**: 22 dBm bei Boards ohne Verstärker (PA), 10 dBm beim Heltec V4 (siehe Hinweis unten)
- **Duty Cycle**: 10%

:::warning[Sendeleistung und ERP-Grenze]
In Deutschland sind im Bereich 869,4–869,65 MHz höchstens **500 mW ERP (ca. 27 dBm)** erlaubt ([BNetzA Vfg. 91/2025, Nr. 54](https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/Allgemeinzuteilungen/_DL/vfg91_2025.pdf?__blob=publicationFile&v=3#page=17)). Der Antennengewinn zählt mit:

```
ERP (dBm) = Leistung am Antennenanschluss (dBm) + Antennengewinn (dBi) − Verluste im Sendeweg (dB) − 2,15
```

**Boards ohne PA:** Die eingestellte TX Power entspricht ungefähr der Leistung am Antennenanschluss. Mit 22 dBm und einer 8-dBi-Antenne liegst du ohne Verluste bei rund 28 dBm ERP und damit bereits über der Grenze.

**Boards mit PA:** Ein zusätzlicher Verstärker hebt die Leistung deutlich über den eingestellten Wert, z. B. beim [Heltec V4](../hardware/geraete#heltec-v4). Richtwerte für den Heltec V4.3:

| TX Power (eingestellt) | Leistung am Antennenanschluss | ERP mit 5-dBi-Antenne (ohne Verluste) |
|---|---|---|
| 10 (Default) | ca. 22 dBm | ca. 25 dBm |
| 14 | ca. 25 dBm | ca. 28 dBm |
| 16–22 | ca. 26 dBm | ca. 29 dBm |

*Einzelmessung an einem Board, andere Boards und Revisionen können abweichen.*

Rechne die TX Power deshalb bei jedem Board zusammen mit Antenne und Kabel nach und reduziere sie bei Bedarf.
:::

:::info[Duty Cycle]
`set dutycycle 10` begrenzt die Sendezeit auf 10 % (ETSI EN300.220-2 für Deutschland).
:::

:::info[Einstellungen speichern]
Klicke nach allen Änderungen auf "Save settings" am unteren Rand.
:::

#### Advert senden

Konfiguriere zuerst die [Regionen](regionen.md) und klicke erst danach auf **"Send Advert"** (CLI: `advert`), damit dein Repeater im Netzwerk sichtbar wird. Ohne `region default` wird der Advert ohne Scope gesendet, und viele Repeater leiten ihn dann gar nicht oder nur über wenige Hops weiter.

:::info[Erweiterte Konfiguration]
Für erweiterte Einstellungen, die über die Web-Oberfläche hinausgehen, steht die [Repeater CLI Reference](https://docs.meshcore.io/cli_commands/) zur Verfügung. Hierüber lassen sich z.B. Advert-Intervalle, Bridging oder Region-Management detailliert konfigurieren.
:::

## Node-ID-Kollisionen vermeiden

Seit MeshCore 1.14 können **2-Byte-Node-IDs** verwendet werden (`set path.hash.mode 1`, siehe Cheat Sheet oben), was Kollisionen deutlich unwahrscheinlicher macht. Es ist dennoch ratsam, vor dem Deployment zu prüfen, dass kein anderer Repeater in deiner direkten Funkreichweite dieselbe 2-Byte-ID hat.

Mehr dazu und eine Schritt-für-Schritt-Anleitung zum Generieren eines Custom Keys findest du auf der Seite [Node-ID-Kollisionen vermeiden](node-id-kollisionen.md).

## Regionen konfigurieren

:::tip[Wichtiger Schritt]
Nach der Grundkonfiguration solltest du deinen Repeater mit den passenden Regionen ausstatten. Dies ist für das zukünftige Netzwerk essentiell.
:::

Regionen begrenzen die Weiterleitung von Nachrichten auf definierte geografische Bereiche und verhindern unkontrolliertes Flooding im Netz. Die vollständige Liste aller verwendeten Regionen findest du auf der [Regionen-Seite](regionen).

**Nächster Schritt:** Lies die Anleitung zur [Regionen-Konfiguration](regionen.md), um deinen Repeater mit den passenden Regionen auszustatten.

## Funktion überprüfen

1. **Einstellungen:** Lies die wichtigsten Werte zurück, z. B. `get radio`, `get tx`, `get dutycycle` und `region list allowed`.
2. **Uhrzeit:** `clock` zeigt die Zeit in UTC (siehe [Uhrzeit setzen](#uhrzeit-setzen)).
3. **Nachbarn:** Gib `discover.neighbors` ein, warte bis zu einer Minute und rufe dann `neighbors` auf. Die Liste zeigt Repeater, die deiner direkt gehört hat, auch ältere Einträge. Der zweite Wert ist die Zeit seit dem letzten Empfang in Sekunden.
4. **Sichtbarkeit:** Sende mit `advert` einen Flood-Advert und suche den Repeater in [CoreScope](https://corescope.meshrheinland.de/#/live). Er erscheint dort erst, wenn ein Observer einen Advert von ihm empfangen hat.

### Uhrzeit setzen

Ohne RTC-Modul oder GPS verliert ein Repeater bei Stromausfall die Uhrzeit, nRF52-Boards (z. B. RAK4631) sogar bei jedem Neustart. Companions, die ihn schon als Kontakt haben, verwerfen seine Adverts, solange deren Zeitstempel nicht neuer ist als der zuletzt gespeicherte.

- **Per Funk:** Melde dich als Admin an und führe `clock sync` aus. Dabei wird die Uhrzeit deines Companions übernommen, sie muss also stimmen.
- **Seriell:** Gib `time <Unix-Zeit>` ein. Unter Linux und macOS liefert `date +%s` den Wert.

Beide Befehle stellen die Uhr nur vorwärts. Dauerhaft hilft ein RTC-Modul wie das DS3231, auf vielen Boards erkennt die Firmware es automatisch.

## Häufige Fragen

**Kann ich einen Repeater per Funk konfigurieren?**

Ja, wenn du das Admin-Passwort kennst oder deine Companion-Node freigeschaltet wurde.

## Ressourcen

**Tools:**
- [MeshCore Flasher](https://flasher.meshcore.io)
- [Prefix Analyzer](https://corescope.meshrheinland.de/#/analytics?tab=collisions)
- [Key Generator](https://gessaman.com/mc-keygen/)
- [USB Config Interface](https://config.meshcore.io)

**Dokumentation:**
- [MeshCore Settings Guide](https://www.meshcore.ch/settings)
- [Repeater CLI Reference](https://docs.meshcore.io/cli_commands/)
- [MeshCore FAQ](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md)
- [Key Generator GitHub](https://github.com/agessaman/meshcore-web-keygen)
