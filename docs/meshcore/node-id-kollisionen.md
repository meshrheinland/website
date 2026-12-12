# Node-ID-Kollisionen vermeiden

MeshCore identifiziert Repeater im Routing über einen Prefix des Public Keys. Seit Version 1.14 unterstützt MeshCore **2-Byte- und 3-Byte-Node-IDs**, was die Kollisionsgefahr drastisch reduziert hat.

## Was hat sich mit Version 1.14 geändert?

Vor 1.14 wurde nur das **erste Byte** des Public Keys als Node-ID verwendet – das bedeutete lediglich 254 mögliche IDs (`0x00` und `0xFF` sind reserviert). Bei dichten Netzwerken war die Kollisionsgefahr entsprechend hoch.

Ab Version 1.14 können **2-Byte-IDs** für das Routing genutzt werden. Das ergibt über 65.000 mögliche Kombinationen. Bei Verwendung von 2- oder 3-Byte-IDs sind Kollisionen auf dem ersten Byte allein damit kein kritisches Problem mehr.

Der Default der Firmware ist allerdings weiterhin **1 Byte**. Bei FLOOD bestimmt der Absender die Größe: Companions über die App-Einstellung „Default Path Hash Size“, Repeater für ihre eigenen FLOOD-Adverts über `set path.hash.mode 1` (siehe [Repeater-Setup](repeater-setup.md)). Weiterleitende Repeater übernehmen die Größe des Pakets.

**Was bleibt relevant:** In unmittelbarer Funkreichweite sollten keine zwei Repeater dieselbe **2-Byte-Node-ID** haben, da Routing-Pfade über diesen Prefix gespeichert werden.

## Kollisionswahrscheinlichkeit mit 2-Byte-IDs

Mit 65.024 möglichen 2-Byte-IDs ist die Wahrscheinlichkeit einer zufälligen Kollision selbst in größeren Netzwerken gering. Bei zufällig und unabhängig gewählten IDs gilt:

- Bei 10 Repeatern: rund 0,07 %, dass mindestens zwei dieselbe ID haben
- Bei 100 Repeatern: rund 7,3 %, dass mindestens zwei dieselbe ID haben
- Ein neuer Repeater trifft bei 100 vorhandenen mit rund 0,15 % eine bereits vergebene ID

Ein bewusstes Prüfen lohnt sich dennoch, insbesondere vor dem Deployment eines neuen Repeaters.

## Kollision prüfen und vermeiden

### 1. Benachbarte IDs prüfen

Der [MeshCore Prefix Analyzer](https://corescope.meshrheinland.de/#/analytics?tab=collisions) zeigt die genutzten Node-Prefixe im Netz. Prüfe dort, welche 2-Byte-Prefixe in deiner Region bereits vergeben sind.

### 2. Key mit gewünschtem Prefix generieren

1. Öffne https://corescope.meshrheinland.de/#/analytics?tab=prefix-tool
2. Lass dir einen freien Prefix vorschlagen
3. Klicke auf "Generate key with this prefix". Du wechselst zum MeshCore Key Generator
4. Klicke auf "Generate Key"
5. Kopiere den generierten Private Key

### 3. Key auf dem Repeater setzen

Nach dem Flashen über die serielle Console im [MeshCore Flasher](https://flasher.meshcore.io/):

```bash
set prv.key <dein-generierter-private-key>
reboot
```

:::warning[Wichtig]
Der neue Key wird erst nach einem Neustart aktiv.
:::

## Häufige Fragen

**Sind Kollisionen bei Companion-Nodes auch ein Problem?**

Nein. Bei der üblichen Companion-Konfiguration im Mesh Rheinland leiten Companions keine Pakete weiter und erscheinen daher nicht als Zwischenstationen im Routing-Pfad. Kollisionen sind daher vor allem bei Repeatern relevant.

**Kann ich die ID nach dem Flashen noch ändern?**

Ja, jederzeit über die serielle Schnittstelle:
```bash
set prv.key <your_private_key>
reboot
```
