# Regionen

Regionen sind geografische Bereiche, die in MeshCore verwendet werden, um die Weiterleitung von Nachrichten auf definierte Gebiete zu begrenzen. Dies verhindert unkontrolliertes Flooding und entlastet das Netzwerk.

## Was sind Regionen?

Ein **Scope** ist der geografische Reichweitenwunsch, den ein Nutzer einer Nachricht hinzufügt. Ein Repeater leitet die Nachricht nur weiter, wenn dieser Scope in seiner Region-Liste vorhanden ist. Das Matching erfolgt exakt (1:1), nicht teilweise.

**So funktioniert es:**
- **Companion-Nutzer** wählen in der App einen Scope für ihre Nachrichten
- **Repeater-Betreiber** konfigurieren am Repeater, welche Scopes weitergeleitet werden
- Nur Repeater mit passendem Scope leiten die Nachricht weiter

:::tip[Nur für gesendete Nachrichten]
Der gewählte Scope beeinflusst nur deine gesendeten Nachrichten. Empfangen kannst du alle Nachrichten des Kanals, unabhängig vom Scope.
:::

### Zweck

- Reduzierung der Menge übermittelter Nachrichten
- Vermeidung von Kollisionen und überforderten Repeatern
- Standardmäßig werden Nachrichten über bis zu 63 Hops (32 bei 2-Byte-IDs) weitergeleitet – oft unnötig weit

![Region Scopes Illustration](/img/meshcore/region-scopes.png)

*Alice sendet eine Nachricht mit Scope `de`. Nur Repeater, die `de` in ihrer Region-Liste haben, leiten die Nachricht weiter. Repeater ohne `de` in ihrer Liste ignorieren die Nachricht.*

## Regionen in unserer Community

In der Mesh Rheinland Community verwenden wir derzeit folgende Regionen:

- `europe` – Europa (Standard laut MeshCore Wiki DE)
- `eu` – Europa (Standard in den Niederlanden)
- `de` – Deutschland
- `de-mitte` – Hessen, Thüringen, Sachsen-Anhalt, Nordrhein-Westfalen, Niedersachsen, Bayern, Sachsen
- `de-west` – Hessen, Niedersachsen, Bremen, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland
- `de-nw` – Nordrhein-Westfalen
- `de-rp` – Rheinland-Pfalz
- `rheinland` – Rheinland
- `bonn` – Bonn
- `eifel` – Eifel
- `koeln` – Köln
- `leverkusen` – Leverkusen
- `ruhrgebiet` – Ruhrgebiet
- `niederrhein` – Niederrhein
- `drielande` – Dreiländereck NL/BE/DE (Grenzregion zur Gewährleistung reibungsloser Kommunikation zwischen den Niederlanden, Belgien und Deutschland)

:::tip[Kompatibilität]
Da noch keine europaweite Einigung auf eine gemeinsame Region existiert, sollten Repeater **beide** Europa-Regionen erhalten: `europe` und `eu`.
:::

Siehe hierzu auch die [Basis-Regionen im MeshCore Wiki DE](https://meshcore-de.fyi/meshcore:allgemeines:regions:basis)

## Companion-Nutzer: Regionen in der App verwenden

Als Companion-Nutzer legst du in der App fest, welche Scopes du für deine Nachrichten verwenden möchtest.

### Regionen-Liste öffnen

Um zur globalen Regionen-Liste zu gelangen:

1. Öffne einen Kanal (z.B. "Public")
2. Tippe rechts oben auf die **drei Punkte**
3. Wähle **"Set Region Scope"**

### Neue Region hinzufügen

In der Regionen-Ansicht kannst du über das **"+"** oben rechts neue Regionen zu deiner Liste hinzufügen:

<div style={{textAlign: 'center', maxWidth: '400px', margin: '0 auto'}}>

![MeshCore App Regionen-Liste](/img/meshcore/app-region-list.png)

</div>

*Beispiel: Die Regionen-Liste mit bonn, de, de-nw, eifel, koeln, leverkusen und rheinland*

### Scope einem Kanal zuweisen

Mit einem **Klick auf einen Eintrag** in der Liste aktivierst du den Scope für den gewählten Kanal:

<div style={{textAlign: 'center', maxWidth: '400px', margin: '0 auto'}}>

![MeshCore App Kanal mit Scope](/img/meshcore/app-channel-scope.png)

</div>

*Beispiel: Kanal "#bonn" mit aktiviertem Scope `bonn` – alle Nachrichten werden nur über Repeater mit Region `bonn` verbreitet*

Der aktive Scope wird unterhalb des Kanalnamens angezeigt (z.B. "Region: bonn").

### Scope entfernen

Um einen Scope von einem Kanal wieder zu entfernen:

1. Öffne den Kanal
2. Tippe auf die **drei Punkte** oben rechts
3. Wähle **"Set Region Scope"**
4. Tippe auf die **drei Punkte** oben rechts
5. Wähle **"Clear Scope"**

:::info[Individuelle Anpassung]
Die Beispiele zeigen die Rheinland-Regionen. Je nach Standort wirst du andere Regionen verwenden – passe die Liste an deine lokale Community an.
:::

## Repeater-Betreiber: Regionen konfigurieren

Als Repeater-Betreiber legst du über die CLI fest, welche Regionen dein Repeater weiterleitet.

### Welche Regionen passen zu meinem Repeater?

Die Liste oben ist eine Übersicht und keine Pflichtliste. Jede zusätzliche Region kann die Sendezeit deines Repeaters erhöhen, wenn er entsprechenden Verkehr weiterleitet.

**Basis für jeden Repeater im Rheinland:** `europe`, `eu`, `de`, dein Bundesland (z. B. `de-nw`) und `rheinland`.

Alles Weitere hängt vom Standort ab. Diese Fragen helfen dir bei der Auswahl:

1. **Wo steht dein Repeater?** Nimm die Region vor Ort dazu, z. B. `bonn` oder `eifel`.
2. **Wie weit reicht er wirklich?** Entscheidend ist, wen dein Repeater direkt und stabil erreicht. Ein Nachbar, der nur ab und zu mit schlechtem SNR auftaucht, ist kein guter Grund für eine weitere Region.
3. **Welche Regionen nutzen deine Nachbarn?** Über mehrere Hops funktioniert die Weiterleitung nur, wenn auch die benachbarten Repeater die Region unterstützen. Direkt gehörte Nachbarn zeigt dir der Befehl `neighbors`. Ihre Regionen findest du, sofern bekannt, in [CoreScope](https://corescope.meshrheinland.de/).
4. **Steht er an einer Grenze?** Wenn du eine Nachbarregion mitversorgst, nimm sie dazu, z. B. `de-rp` im südlichen Rheinland oder `drielande` im Dreiländereck.

Ein Repeater mitten in Köln braucht `eifel` meist nicht, ein Repeater am Rand der Eifel meist weder `ruhrgebiet` noch `niederrhein`. Betreibst du mehrere Repeater, prüfe die Liste für jeden Standort einzeln. Wenn du unsicher bist, frag kurz in der Community nach.

### Beispiel: Alle Rheinland-Regionen anlegen

Regionen werden über die CLI des Repeaters konfiguriert (USB, Seriell oder Remote via App). Das Beispiel enthält alle Regionen der Übersicht. Übernimm daraus nur die Blöcke, die zu deinem Standort passen. Die letzten vier Befehle (`set flood.max.unscoped 2`, `region home`, `region default` und `region save`) gehören immer dazu.

```bash
region put europe
region allowf europe

region put eu
region allowf eu

region put de
region allowf de

region put de-mitte
region allowf de-mitte

region put de-west
region allowf de-west

region put de-nw
region allowf de-nw

region put de-rp
region allowf de-rp

region put rheinland
region allowf rheinland

region put bonn
region allowf bonn

region put eifel
region allowf eifel

region put koeln
region allowf koeln

region put leverkusen
region allowf leverkusen

region put ruhrgebiet
region allowf ruhrgebiet

region put niederrhein
region allowf niederrhein

region put drielande
region allowf drielande

# Flood-Pakete ohne Scope nur lokal weiterleiten (ab v1.16.0)
set flood.max.unscoped 2

region home de-nw
region default de

region save
```

**Befehle erklärt:**

- `region put <name>` – Fügt eine Region zur Liste hinzu
- `region allowf <name>` – Erlaubt Flood-Weiterleitung für diese Region
- `set flood.max.unscoped 2` – Leitet Flood-Pakete ohne Scope nur weiter, wenn sie höchstens einen Hop hinter sich haben. Der Default der Firmware ist `64`. In dicht versorgten Gegenden kannst du auch `1` ausprobieren, dann leitet dein Repeater nur weiter, was er direkt vom Absender hört
- `region remove <name>` – Entfernt die Region mit genau diesem Namen (danach `region save` nicht vergessen)
- `region save` – Speichert die Konfiguration dauerhaft
- `region default <name>` - gibt den Adverts des Repeaters auch den Scope
- `region home <name>` - wird nicht verwendet, kann aber bereits gesetzt werden

:::tip[Region-Verwaltung]
Nach jeder Änderung an Regionen muss `region save` ausgeführt werden, damit die Konfiguration nach einem Neustart erhalten bleibt.
:::

:::info[Bisher `region denyf *` gesetzt?]
Damit sperrt dein Repeater Flood-Pakete ohne Scope komplett, und `flood.max.unscoped` hat keine Wirkung. Auch direkt empfangene Pakete leitet er dann nicht weiter. Das trifft vor allem neue Nutzer, die noch keinen Scope gesetzt haben. Wir empfehlen deshalb die Hop-Grenze. Dafür brauchst du mindestens Firmware v1.16.0, **aktualisiere also bei Bedarf zuerst**. So stellst du um:

```bash
set flood.max.unscoped 2
region allowf *
region save
```
:::

:::warning[Regionen separat sichern]
Regionen sind im Config-Export nicht enthalten und werden nach einem Flash mit anschließendem Config-Import nicht wiederhergestellt. Notiere dir vorher die Ausgabe des Befehls `region`, um sie danach neu anlegen zu können.
:::

### Technische Anforderungen

- Maximum 30 Bytes (UTF-8)
- Nur Kleinbuchstaben und Bindestriche
- Maximal 32 Regionen pro Repeater
- Eindeutigkeit im Netz erforderlich

## Schema-Diskussion

Die Community hat erkannt: **„Es wird nicht das eine Schema geben, was jeder versteht."**

Zu feinkörnige Aufteilungen sind kontraproduktiv. Landschaften und Metropolregionen (beispielsweise `rhein-main`) sind oft sinnvoller als starre Verwaltungsgrenzen.

### Basis-Schema (ISO 3166-2)

Als empfohlenes grundlegendes Schema für Deutschland:

- `de` – Deutschland (Bundesebene)
- `de-bw` – Baden-Württemberg
- `de-by` – Bayern
- `de-he` – Hessen
- `de-nw` – Nordrhein-Westfalen
- ... (weitere Bundesländer nach ISO 3166-2)

## Ressourcen

- [MeshCore Wiki DE: Regionen](https://meshcore-de.fyi/meshcore:allgemeines:regions)
- [Repeater CLI Reference](https://github.com/meshcore-dev/MeshCore/wiki/Repeater-&-Room-Server-CLI-Reference)
