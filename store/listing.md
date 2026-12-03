# Microsoft Store – Einreichung FlowBreak 1.0.0

Store-ID: 9MTF4H794L3Z · Paket: `release/1.0.0/FlowBreak-Store-1.0.0.appx` (`npm run build:store`)

Reihenfolge im Partner Center: **Übermittlung starten** → Abschnitte unten der Reihe nach.

---

## 1. Preise und Verfügbarkeit

- Märkte: alle Märkte
- Sichtbarkeit: öffentlich, im Store auffindbar
- Preis: **Kostenlos**
- Kostenlose Testversion: keine

## 2. Eigenschaften

- Kategorie: **Produktivität** (Unterkategorie: keine)
- Personenbezogene Daten gesammelt/übertragen? **Ja** (IP-Adresse geht an YouTube, wenn ein eigenes Video eingetragen ist) → dadurch erscheint das Feld für die Datenschutz-URL
- Datenschutzrichtlinien-URL: `https://mansourtech.org/flowbreak/privacy`
- Website: `https://mansourtech.org/flowbreak`
- Support-Kontakt: `support@mansourtech.org`
- Anzeigemodus (Windows Mixed Reality): **nichts** ankreuzen, auch nicht „PC“
- Produkterklärungen: Standard-Haken lassen (andere Laufwerke, OneDrive-Sicherung); „record and broadcast clips“ **aus** (nur für Spiele); Stift, generative KI: **nein**
- Systemanforderungen: keine besonderen (Tastatur + Maus reichen)

## 3. Altersfreigaben (IARC-Fragebogen)

- App-Typ: **„Alle anderen App-Typen“**
- Teilen von Benutzerinhalten: **Nein**
- Online-Inhalte (Inhalte, die nicht im Download stecken): **Ja** – eigenes YouTube-Video in den Einstellungen
- Bewerbung/Verkauf altersbeschränkter Produkte: **Nein**
- Standort teilen: **Nein**
- Digitale Käufe in der App: **Nein** (Spenden laufen außerhalb der App im Browser)
- Geldauszahlungen, Gutscheine, Krypto, NFTs: **Nein**

Ergebnis bei Submission 1: IARC 3+, Microsoft 3+, ESRB Everyone, keine interaktiven Elemente.

## 4. Übermittlungsoptionen

**Hinweise für die Zertifizierung** (optional, Englisch). Bei Submission 1 (1.0.0) leer gelassen.
Falls Microsoft wegen „App startet nicht / kein Fenster“ ablehnt, diesen Text eintragen
(der lange Text war für das Feld zu groß):

```
Tray app: no window opens on launch; a clock icon appears in the system tray. Right-click it -> "Take break now" opens the break window; "Settings..." opens settings. Set "Break interval" to 1 min to see the reminder toast. Works offline, no login. Starts at sign-in (can be disabled in Windows Settings -> Apps -> Startup).
```

**Eingeschränkte Funktionen – Begründung für `runFullTrust`** (Pflicht, Englisch, so eingereicht):

```
Electron Win32 desktop app packaged via Desktop Bridge. Needs runFullTrust to run as a tray app, read system idle time, and show the always-on-top break window.
```

## 5. Pakete

- `FlowBreak-Store-1.0.0.appx` hochladen (Gerätefamilie: Windows Desktop)

## 6. Store-Einträge

Sprachen: **Deutsch (de-DE)** und **Englisch (en-US)** – je ein Eintrag.
Pflicht pro Sprache: Beschreibung + mindestens 1 Screenshot (Desktop, mind. 1366 × 768).

### Deutsch

**Kurzbeschreibung**

```
Sanfte Pausen-Erinnerungen mit kurzen Dehnübungen für Schultern, Nacken und Rücken – direkt aus dem Infobereich.
```

**Beschreibung**

```
FlowBreak erinnert dich daran, regelmäßig aufzustehen und dich zu bewegen – ohne dich ständig aus der Arbeit zu reißen.

Die App läuft unauffällig im Infobereich der Taskleiste. Wenn eine Pause fällig ist, kündigt ein kleiner Hinweis in der Ecke sie ein paar Sekunden vorher an. Du kannst sofort starten oder die Pause aufschieben. Im Pausenfenster zeigt FlowBreak eine kurze Übung mit Video, etwa für Schultern, Nacken, oberen Rücken oder Brust.

FlowBreak merkt, wenn du nicht am Rechner bist: Ist die Tastatur länger unbenutzt, pausiert der Countdown. Nach der Mittagspause wirst du also nicht sofort wieder an eine Pause erinnert.

Funktionen:
• Pausen-Erinnerung mit einstellbarem Intervall und Pausendauer
• Erkennt Abwesenheit und pausiert den Countdown automatisch
• Vorab-Hinweis mit „Jetzt starten“ und „Aufschieben“
• 9 kurze Übungen mit Video für Schultern, Nacken, oberen Rücken und Brust
• Auf Wunsch eigenes YouTube-Video für die Pausen, z. B. die Übungen deiner Physiotherapie
• Startet automatisch mit Windows (abschaltbar)
• Deutsch, Englisch und Arabisch
• Funktioniert offline, ohne Konto, ohne Werbung, ohne Tracking

FlowBreak ist kostenlos und Open Source. Wenn es dir hilft, freue ich mich über eine kleine Spende.

Hinweis: FlowBreak ersetzt keine medizinische Beratung. Wenn du Schmerzen hast, sprich mit einer Ärztin, einem Arzt oder deiner Physiotherapie.
```

**Neuigkeiten in dieser Version**

```
Erste Version im Microsoft Store. Neu: FlowBreak startet auf Wunsch automatisch mit Windows.
```

**Produktfeatures** (je eine Zeile)

```
Pausen-Erinnerung mit einstellbarem Intervall
Pausiert automatisch, wenn du nicht am Rechner bist
Vorab-Hinweis mit „Jetzt starten“ und „Aufschieben“
9 Dehnübungen mit Video für Schultern, Nacken und Rücken
Eigenes YouTube-Video für die Pausen möglich
Offline, ohne Konto, ohne Werbung
```

**Suchbegriffe** (max. 7 Begriffe, max. 21 Wörter insgesamt; so eingereicht, „FlowBreak“ ggf. durch „Rücken Übungen Büro“ ersetzt)

```
Pausen Erinnerung Software
Arbeitsplatzpausen Erinnerer
Nacken Übungen PC
Büro Bewegung App
Dehnübungen
Bildschirmpause
Rücken Übungen Büro
```

**Copyright**

```
© 2026 MansourTech
```

### English

**Short description**

```
Gentle break reminders with short stretches for shoulders, neck and back – right from your system tray.
```

**Description**

```
FlowBreak reminds you to stand up and move regularly – without constantly pulling you out of your work.

It sits quietly in the system tray. When a break is due, a small toast in the corner gives you a few seconds' notice, so you can start right away or snooze. The break window then shows a short guided movement with video, for example for your shoulders, neck, upper back or chest.

FlowBreak notices when you're away: if the keyboard has been idle for a while, the countdown pauses. So you won't get a break reminder the moment you come back from lunch.

Features:
• Break reminders with adjustable interval and break duration
• Detects when you're away and pauses the countdown automatically
• Heads-up toast with "Start now" and "Snooze"
• 9 short video-guided movements for shoulders, neck, upper back and chest
• Optionally play your own YouTube video during breaks, e.g. your physiotherapist's routine
• Starts automatically with Windows (can be turned off)
• English, German and Arabic
• Works offline – no account, no ads, no tracking

FlowBreak is free and open source. If it helps you, a small donation keeps it going.

Note: FlowBreak is not a substitute for medical advice. If you are in pain, talk to a doctor or physiotherapist.
```

**What's new in this version**

```
First release in the Microsoft Store. New: FlowBreak can start automatically with Windows.
```

**Product features**

```
Break reminders with adjustable interval
Pauses automatically while you're away
Heads-up toast with "Start now" and "Snooze"
9 video-guided stretches for shoulders, neck and back
Play your own YouTube video during breaks
Offline, no account, no ads
```

**Search terms**

```
break reminder
stretch
posture
neck
back pain
ergonomics
rest timer
```

**Copyright**

```
© 2026 MansourTech
```

---

## 7. Nächstes Update: Meeting-Erkennung

Nur die Felder, die sich gegenüber 1.0.0 ändern. Alles andere bleibt wie oben.

**Eigenschaften / Datenschutz:** keine Änderung. Die Erkennung läuft nur lokal: FlowBreak fragt Windows (Audio-Sitzungen und Registry), *ob* Mikrofon oder Kamera gerade benutzt werden, nie Ton oder Bild, und überträgt nichts. Keine neue Capability nötig (`runFullTrust` reicht). Datenschutzseite auf mansourtech.org um einen Satz dazu ergänzen.

**Hinweise für die Zertifizierung** (optional, Englisch):

```
Meeting detection: FlowBreak only checks whether the microphone or camera is in use (Windows audio session state and the privacy settings in the registry) and whether presentation mode or a full-screen app is active. It does this through a small readable PowerShell script (meeting-helper.ps1 in the app's data folder). It never accesses audio or video, and nothing leaves the device. Can be turned off in Settings > Meetings.
```

**Vor dem Einreichen testen:** Store-Build (`npm run build:store`) installieren, Intervall auf 1 Min., Teams-Call starten. Tray muss „Pause kommt nach dem Anruf“ zeigen.

### Deutsch

**Beschreibung:** nach dem Absatz zur Abwesenheit einfügen

```
FlowBreak nimmt Rücksicht auf Meetings: Sind Mikrofon oder Kamera aktiv, etwa in Teams, Zoom oder Meet, oder läuft eine Präsentation, kommt die Pause erst danach. Für Meetings ohne Kamera und Mikrofon gibt es den Meeting-Modus im Infobereich.
```

**Funktionen-Liste:** nach „Erkennt Abwesenheit …“ einfügen

```
• Erkennt Anrufe und Präsentationen und zeigt die Pause erst danach
```

**Produktfeatures:** neue Zeile

```
Pause erst nach Anrufen und Präsentationen
```

**Neuigkeiten in dieser Version**

```
Neu: Die Pause kommt erst nach dem Anruf oder der Präsentation. Für andere Meetings gibt es den Meeting-Modus im Infobereich.
```

### English

**Description:** insert after the paragraph about being away

```
FlowBreak respects your meetings: when your microphone or camera is in use, for example in Teams, Zoom or Meet, or while you present, the break waits until you're done. For meetings without camera or microphone, there's a meeting mode in the tray.
```

**Features list:** insert after "Detects when you're away …"

```
• Detects calls and presentations and shows the break afterwards
```

**Product features:** new line

```
Breaks wait until your call or presentation ends
```

**What's new in this version**

```
New: breaks now wait until your call or presentation ends. For other meetings, use meeting mode in the tray.
```
