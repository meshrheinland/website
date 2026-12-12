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

Abschließend die Regionen konfigurieren: [Beispiel – alle Rheinland-Regionen anlegen](regionen#beispiel-alle-rheinland-regionen-anlegen)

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
- **TX Power**: abhängig von Board, Antenne und Verlusten im Sendeweg (siehe Hinweis unten)
- **Duty Cycle**: 10%

:::warning[Sendeleistung und ERP-Grenze]
Der eingestellte TX-Power-Wert ist der Sollwert für die Ausgangsleistung des Funkchips (z. B. SX1262). Einige Boards haben dahinter einen zusätzlichen Verstärker (PA), z. B. der [Heltec V4](../hardware/geraete#heltec-v4). Dort liegt die Leistung am Antennenanschluss deutlich über dem eingestellten Wert.

In Deutschland sind im Bereich 869,4–869,65 MHz höchstens **500 mW ERP (ca. 27 dBm)** erlaubt ([BNetzA Vfg. 91/2025, Nr. 54](https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/Allgemeinzuteilungen/_DL/vfg91_2025.pdf?__blob=publicationFile&v=3#page=17)). Der Antennengewinn zählt mit:

```
ERP (dBm) = Leistung am Antennenanschluss (dBm) + Antennengewinn (dBi) − Verluste im Sendeweg (dB) − 2,15
```

Beispiel Heltec V4.3 (KCT8103L): Eine vorläufige leitungsgebundene Messung an einem Board (tinySA, Median aus je drei Messungen, Messunsicherheit nicht bestimmt) ergab bei TX 10 rund 22 dBm, bei TX 14 rund 25 dBm und bei TX 16 rund 26 dBm. Von TX 16 bis TX 22 war auf diesem Board keine weitere Leistungssteigerung messbar. Andere Revisionen (z. B. V4.2 mit GC1109) können abweichen. Mit einer 5-dBi-Antenne ergibt TX 16 rechnerisch rund 29 dBm ERP vor Verlusten im Sendeweg, also über der Grenze, solange diese Verluste unter etwa 2 dB liegen. MeshCore (v1.18.0) setzt beim Heltec V4 standardmäßig TX 10, laut Kommentar im Quellcode rund 22 dBm am Ausgang. Messung und Methode: [kernel-error.de, Teil 4](https://www.kernel-error.de/2026/12/01/lora-mesh-meshcore-teil-4-antennen-kabel-messen/).

Bei Boards mit PA die TX Power also nicht pauschal auf 22 setzen, sondern zusammen mit Antenne und Kabel nachrechnen.
:::

:::info[Duty Cycle]
`set dutycycle 10` begrenzt die Sendezeit auf 10 % (ETSI EN300.220-2 für Deutschland).
:::

:::info[Einstellungen speichern]
Klicke nach allen Änderungen auf "Save settings" am unteren Rand.
:::

#### Advert senden

Nach dem Speichern der Einstellungen klicke auf **"Send Advert"**, damit dein Repeater im Netzwerk sichtbar wird.

:::info[Erweiterte Konfiguration]
Für erweiterte Einstellungen, die über die Web-Oberfläche hinausgehen, steht die [Repeater CLI Reference](https://github.com/meshcore-dev/MeshCore/wiki/Repeater-&-Room-Server-CLI-Reference) zur Verfügung. Hierüber lassen sich z.B. Advert-Intervalle, Bridging oder Region-Management detailliert konfigurieren.
:::

## Node-ID-Kollisionen vermeiden

Seit MeshCore 1.14 können **2-Byte-Node-IDs** verwendet werden (`set path.hash.mode 1`, siehe Cheat Sheet oben), was Kollisionen deutlich unwahrscheinlicher macht. Es ist dennoch ratsam, vor dem Deployment zu prüfen, dass kein anderer Repeater in deiner direkten Funkreichweite dieselbe 2-Byte-ID hat.

Mehr dazu und eine Schritt-für-Schritt-Anleitung zum Generieren eines Custom Keys findest du auf der Seite [Node-ID-Kollisionen vermeiden](node-id-kollisionen.md).

## Regionen konfigurieren

:::tip[Wichtiger letzter Schritt]
Nach der Grundkonfiguration solltest du deinen Repeater mit den passenden Regionen ausstatten. Dies ist für das zukünftige Netzwerk essentiell.
:::

Regionen begrenzen die Weiterleitung von Nachrichten auf definierte geografische Bereiche und verhindern unkontrolliertes Flooding im Netz. Die vollständige Liste aller verwendeten Regionen findest du auf der [Regionen-Seite](regionen).

**Nächster Schritt:** Lies die Anleitung zur [Regionen-Konfiguration](regionen.md), um deinen Repeater mit den passenden Regionen auszustatten.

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
- [Repeater CLI Reference](https://github.com/meshcore-dev/MeshCore/wiki/Repeater-&-Room-Server-CLI-Reference)
- [MeshCore FAQ](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md)
- [Key Generator GitHub](https://github.com/agessaman/meshcore-web-keygen)
