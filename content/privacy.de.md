# Datenschutzerklärung

Gültig ab: 2026-12-29 · Version 1.7

Diese Datenschutzerklärung ("Erklärung") beschreibt, wie Oleh Herasymenko ("wir", "uns", "unser") Ihre personenbezogenen Daten verarbeitet und schützt, wenn Sie die mobile Anwendung Eduvia (die "App") nutzen.

Wir haben diese Erklärung bewusst in einfacher Sprache geschrieben. Viele unserer Nutzerinnen und Nutzer lesen sie mit einem Übersetzer, und eine Datenschutzerklärung ist nur dann nützlich, wenn man sie versteht.

Diese Erklärung entspricht der Datenschutz-Grundverordnung (DSGVO).

**Verantwortlicher**

Oleh Herasymenko
Röntgenstraße 5
88048 Friedrichshafen
Deutschland
E-Mail: <thevaltorna@gmail.com>
Website: <https://geteduvia.com>

## Das Wichtigste in Kürze

- Eduvia ist eine App für Sprechtraining mit einem KI-Sprachtutor. Damit sie funktioniert, muss sie Ihre Stimme verarbeiten und sich merken, worüber Sie sprechen.
- **Wir speichern Ihre Stimme nie.** Damit der Tutor Sie versteht, wird Ihre Sprache während des Gesprächs in Text umgewandelt. In der neuen Version der App schickt unser Server das Audio dafür über den Dienst OpenRouter an die Spracherkennung von ElevenLabs; beide sind US-Unternehmen, und nach ihren vertraglichen Zusagen bewahren beide weder das Audio noch den Text auf, sobald die Anfrage beantwortet ist, mit den in Abschnitt 4 genannten Ausnahmen. In älteren Versionen der App, und immer dann, wenn diese Umwandlung für eine Äußerung fehlschlägt, geht das Audio wie bisher an Googles Gemini-KI in der EU; dort kann es bis zu 24 Stunden in einem Zwischenspeicher liegen (Abschnitt 4). Wir selbst bewahren Audio nie auf, weder in Dateien noch in unserer Datenbank; nur in der Übung zu den Redemitteln liegt Ihre gesprochene Antwort kurz in einer temporären Datei und wird danach gelöscht (Abschnitt 4). Gespeichert werden nur Text-Transkripte.
- **Gespräche werden als Text gespeichert**, solange Ihr Konto besteht. In der App können Sie ein einzelnes Gespräch derzeit nicht selbst löschen. Schreiben Sie uns, und wir löschen ein bestimmtes Gespräch oder einen Eintrag im Tutor-Gedächtnis für Sie, in der Regel innerhalb weniger Tage, spätestens innerhalb eines Monats. Ihr ganzes Konto können Sie jederzeit selbst in der App löschen.
- **Der Tutor merkt sich Sie.** Nach dem Einstufungsgespräch und nach jedem freien Gespräch speichert die KI kurze persönliche Fakten, die Sie erzählt haben (zum Beispiel über Ihre Arbeit oder Familie), damit das nächste Gespräch natürlich weitergehen kann.
- **Ihre Gespräche und Lerndaten liegen in Frankfurt (Deutschland, EU).** Googles Gemini-Modell, das die Antworten des Tutors erzeugt, arbeitet ebenfalls in der EU, und Google trainiert damit keine Modelle. Außerhalb der EU verarbeitet werden: die Umwandlung Ihrer Sprache in Text in der neuen Version der App (OpenRouter und ElevenLabs, Abschnitt 4), Ihre Anmeldung (Firebase Authentication), Absturzberichte, Analyse (nur mit Ihrer Einwilligung), Push-Zustellung und die Abonnementverwaltung (RevenueCat); die Garantien dafür stehen in Abschnitt 5.
- **Wie Sie die App bedienen, erfassen wir nur mit Ihrem Ja.** Die neueste Version der App zählt grundlegende Schritte ohne Gesprächsinhalte, und Absturzberichte sind an; beides können Sie im Profil ausschalten (Abschnitt 7).
- **Die Website nutzt das Meta Pixel nur, wenn Sie zustimmen**, im Cookie-Banner, um unsere Werbung zu messen. Die App nutzt es nicht.
- **Erinnerungen werden auf Ihrem Telefon geplant.** Wenn Sie Mitteilungen erlauben, speichert unser Server außerdem das Push-Token Ihres Geräts, damit wir Ihnen Mitteilungen senden können (Abschnitt 6).
- Wir **verkaufen Ihre Daten nicht** und geben sie **nicht an Prüfungsanbieter oder Sprachschulen** weiter. An Behörden geben wir Daten nur heraus, wenn uns ein Gesetz oder eine gerichtliche Anordnung im Einzelfall dazu verpflichtet; von uns aus melden wir nichts an Ausländerbehörde, Jobcenter oder BAMF.
- Sie können **Ihre Daten als JSON-Datei exportieren** und **Ihr Konto direkt in der App löschen**.

## 1. Begriffe

- **Personenbezogene Daten**: alle Informationen, die sich auf eine identifizierte oder identifizierbare Person beziehen.
- **Verarbeitung**: alles, was mit personenbezogenen Daten geschieht: Erheben, Speichern, Verwenden, Offenlegen oder Löschen.
- **Verantwortlicher**: Oleh Herasymenko, der über Zwecke und Mittel der Verarbeitung entscheidet.
- **Sie, Nutzer**: jede Person, die die App nutzt.
- **App**: die mobile Anwendung Eduvia aus dem App Store und aus Google Play.
- **KI-Tutor ("Thorsten")**: der automatische Sprachtutor der App. Er führt Gesprächsübungen auf Deutsch und erzeugt Rückmeldungen mit Googles Gemini-Modellen; in der neuen Version der App wird Ihre Sprache dafür von der Spracherkennung von ElevenLabs, die wir über OpenRouter nutzen, in Text umgewandelt (Abschnitt 4). Thorsten ist Software, kein Mensch.
- **Übungssitzung**: eine gesprochene Übung mit dem KI-Tutor: ein freies Gespräch, das Einstufungsgespräch, eines der Rollenspiel-Szenarien, ein Gespräch über ein Bild oder eine kurze Fragerunde.
- **Sprachdaten**: die Audioaufnahme Ihrer Sprache während einer Übungssitzung.
- **Transkript**: die Textaufzeichnung einer Übungssitzung: Ihre Äußerungen, wie die KI sie erkannt hat, die Antworten des Tutors sowie die angezeigten Korrekturen, Hinweise und Übersetzungen.
- **Tutor-Gedächtnis**: kurze persönliche Fakten, die die KI automatisch aus Ihren Gesprächen zieht, damit der Tutor Sie zwischen den Sitzungen wiedererkennt.
- **Lernprofil**: Ihre Muttersprache, die Sprache der Benutzeroberfläche, Ihre Selbsteinschätzung des Niveaus, Ihre Interessen und Ihr Lernziel.

## 2. Was Eduvia ist

Eduvia ist eine App zum Üben von gesprochenem Deutsch mit einem KI-Sprachtutor. Sie bietet freie Gespräche, über 200 Rollenspiel-Szenarien von A1 bis C1, Korrekturen im laufenden Gespräch, eine Auswertung nach jeder Sitzung in Ihrer Sprache, ein langfristiges Tutor-Gedächtnis, einen Wortschatztrainer mit Intervallwiederholung, Fortschrittsstatistiken, die Übersetzung jeder Tutor-Äußerung und, je nach Version der App, kurze Lesetexte. Die neue Version der App bietet außerdem einen Tagesplan, Gespräche über Bilder, die wir bereitstellen (Sie laden keine eigenen Bilder hoch), kurze Fragerunden, einen Trainer für Redemittel, Wortsammlungen mit Übungen und einem Wörter-Test sowie eine Durchsicht Ihrer Fehler nach dem Gespräch. Oberfläche und Inhalte sind in zehn Sprachen verfügbar.

Eduvia ist ein unabhängiges Übungswerkzeug. Die App ist mit keinem Prüfungsanbieter verbunden. Einige Übungen trainieren im Format typischer Prüfungsaufgaben (zum Beispiel die Bildbeschreibung des DTZ); sie sind Training, keine offizielle Prüfung, und ihre Punkte sind Übungsschätzungen ohne offizielle Bedeutung. Einzelheiten stehen in den [Nutzungsbedingungen](https://geteduvia.com/terms/de/).

## 3. Welche Daten wir erheben

### 3.1 Konto, Profil und Einstellungen

- Ihre Firebase-Nutzerkennung, Ihre E-Mail-Adresse, der Name, den Sie in der App eingeben (vorausgefüllt aus Ihrem Apple- oder Google-Profil), und die URL Ihres Profilbilds; außerdem, wann Sie das Onboarding und das Einstufungsgespräch abgeschlossen haben.
- Ein "aussprechbarer Name": eine vereinfachte Version Ihres Namens, die die deutsche Stimme aussprechen kann, zum Beispiel aus dem Kyrillischen in lateinische Buchstaben übertragen.
- Ihre Oberflächensprache, Ihre Zeitzone, die Tutor-Stimme, Ihr tägliches Lernziel in Minuten und die Einstellung der adaptiven Lernpause.
- Ihre Erinnerungseinstellungen: ob Erinnerungen an sind, die tägliche Erinnerung mit Stunde und Minute, Streak-Erinnerungen, Wochenfortschritt, fällige Wörter zur Wiederholung und Ruhezeiten; außerdem die Einstellungen Ihres Worttrainers (neue Wörter und Wiederholungen pro Tag, Größe einer Runde und die Stunde, zu der Ihr Lerntag beginnt).
- Ihre Tutor-Einstellungen: Sprechgeschwindigkeit, automatisches Vorlesen der Wortkarten und Mikrofonmodus (freihändig oder Push-to-talk); in der neuen Version der App außerdem Ihre Gesprächseinstellungen: wie Korrekturen angezeigt werden, ob Hinweise und automatische Übersetzungen an sind, Lautstärke, Signalton und Geräuschunterdrückung.
- Ihre Datenschutz-Entscheidungen mit Datum: App-Nutzung, Hilfe beim Verbessern (in älteren Versionen: Analyse) und Absturzberichte, jeweils an oder aus (Abschnitt 7).
- In der neuesten Version der App, solange Sie das Onboarding nicht beendet haben: Ihre bisherigen Angaben (Name, Niveau, Interessen, Lernzeit) und wie weit Sie gekommen sind, damit Sie dort weitermachen können, auch auf einem anderen Gerät.
- Ihre Bestätigung des Hinweises zur Sprachverarbeitung, den die neue Version der App vor dem ersten Sprechen zeigt: die Version des Hinweises, den Zeitpunkt (Zeit unseres Servers), die Sprache, in der er angezeigt wurde, und die App-Version. Wir speichern die erste Bestätigung jeder Version des Hinweises als Nachweis, dass wir Sie informiert haben (Abschnitte 4 und 9).
- Ihre Interessen. Sie prägen die Gesprächsthemen.
- Ihr Lernziel: die Art des Ziels (Alltag, Arbeit, Prüfung oder Sprache erhalten); wenn Sie eine Beschreibung oder einen Prüfungsnamen hinzufügen, werden auch diese gespeichert. Der Prüfungsname steuert nur die Gesprächsthemen; Übungen im Prüfungsformat sind Training, keine offizielle Prüfung (Abschnitt 2).
- Eine interne Kundenkennung für RevenueCat (rcAppUserId), die wir erzeugen. Sie ist weder Ihr Name noch Ihre E-Mail-Adresse.

### 3.2 Tutor-Gedächtnis: was sich der Tutor über Sie merkt

Nach dem Einstufungsgespräch und nach jeder Sitzung im freien Gespräch zieht die KI automatisch stabile persönliche Fakten aus dem, was Sie erzählt haben, und speichert sie. So kann der Tutor beim nächsten Mal fragen: "Wie ist der Umzug gelaufen?" oder "Wie geht es Ihrer Tochter in der Schule?".

Jeder Gedächtniseintrag enthält:

- ein Thema, etwa Wohnen, Arbeit, Familie, Hobby oder Pläne; wenn Sie sie selbst ansprechen, können Notizen auch sensible Bereiche wie Ihre Gesundheit oder Ihren Aufenthaltsstatus berühren (Abschnitt 3.5),
- eine kurze Notiz in Ihrer Muttersprache.

Die KI führt außerdem "offene Themen" (Dinge, nach denen sich im nächsten Gespräch zu fragen lohnt) und Themen, über die Sie nicht sprechen wollten, damit der Tutor sie nicht wieder anspricht.

Diese Fakten werden zu Beginn jeder folgenden Sitzung wieder an Google Gemini gesendet, damit das Gespräch dort anknüpfen kann, wo es aufgehört hat.

Wichtig zu wissen:

- Das Tutor-Gedächtnis entsteht **automatisch aus Ihrem Gespräch**, nicht aus einem Formular, das Sie ausfüllen.
- Es wird **zusammen mit Ihrem Konto gelöscht**. In der App können Sie einen einzelnen Gedächtniseintrag oder ein einzelnes Gespräch derzeit nicht selbst löschen. Wenn der Tutor etwas vergessen soll, schreiben Sie uns, und wir löschen den Eintrag oder das Gespräch für Sie (Abschnitt 11); Ihr ganzes Konto können Sie jederzeit selbst löschen und Ihre Daten vorher exportieren.
- Praktischer Rat: **Erzählen Sie dem Tutor nichts, was nicht gespeichert werden soll.**

### 3.3 Übungssitzungen und Lerndaten

- Das vollständige Text-Transkript jedes Gesprächs: jede Äußerung mit Zeitpunkt, dazu Hinweise, Übersetzungen, Korrekturen, umformulierte Sätze und die Bewertung jeder Äußerung.
- Sitzungsdaten: Modus, Szenario, Dauer, Zeitpunkt, Anzahl der Äußerungen, wie die Sitzung endete und wie oft Sie die Hilfen (Antwortvorschlag, Worterklärung) genutzt haben.
- Die Hinweise unserer eigenen Grammatikprüfung zu jeder Ihrer Äußerungen: welche Stelle im Satz betroffen ist, die Art des Fehlers und ein Korrekturvorschlag. Sie werden zusammen mit der Äußerung gespeichert und dienen der Auswertung nach der Sitzung.
- Die Auswertung nach der Sitzung: eine Zusammenfassung in Ihrer Muttersprache, Fehler nach Kategorien, eine Genauigkeitsquote, die Redeanteile von Ihnen und dem Tutor, neue Wörter, eine CEFR-Niveau-Einschätzung, Teilwerte für Wortschatz, Satzbau, Flüssigkeit und Verstehen, Ihre Stärken, die besprochenen Themen und die erreichten Szenario-Ziele.
- Der "eingefrorene" Sitzungs-Prompt: der genaue Kontext, der für diese Sitzung an das KI-Modell gesendet wurde.
- Eine kurze Zusammenfassung älterer Gesprächsrunden, die die KI während der Sitzung erstellt, damit der Kontext kurz bleibt (Abschnitt 4).
- Die Entscheidung, ob wir Sie nach dieser Sitzung um eine Bewertung im App Store oder bei Google Play bitten dürfen: ob die Sitzung dafür in Frage kam, die Gründe dafür oder dagegen, die Art der Sitzung (Einstufungsgespräch oder reguläre Sitzung), ob Sie zu diesem Zeitpunkt ein Abonnement hatten, und der Zeitpunkt.
- Ihre wiederkehrenden Schwachstellen: Fehlerkategorien, ihre Häufigkeit, die betroffenen Sitzungen, der Trend und wie oft wir sie Ihnen gezeigt haben.
- Ihr Wortschatz: jedes gespeicherte Wort mit Übersetzung, Status, Wortart, Genus und Artikel, Aussprache, dem ersten Satz, in dem es vorkam, samt Übersetzung, der Herkunftssitzung und den Daten der Intervallwiederholung (Wiederholungen, Leichtigkeit, Intervall, Aussetzer und nächster Wiederholungstermin).
- Ihr Fortschritt: CEFR-Niveau mit Verlauf, Sitzungszähler, Streaks, Statistiken je Szenario und eine Schätzung der Zeit bis zum nächsten Niveau.
- Ihre Übungen außerhalb der Gespräche in der neuen Version der App: Ihre Wortsammlungen (auch selbst angelegte, mit Titel und Wörtern) und deren Reihenfolge, Ihr Tagesplan, Ihr Stand bei den Redemitteln (Wiederholungsdaten je Wendung und ob Ihre gesprochene Antwort verstanden wurde, nie ihr Wortlaut), Sätze aus Ihren Gesprächen, in denen Sie ein gespeichertes Wort oder ein Redemittel verwendet haben, Ihre Ergebnisse in Übungen (in Tipp-Übungen auch die Antwort, die Sie getippt haben), Ihr bestes Ergebnis im Wörter-Test, an welchen Tagen Sie eine Übungsrunde abgeschlossen haben (für Ihre Serie) sowie welche Bedienhinweise die App Ihnen schon gezeigt hat.
- Mit welcher App-Version und auf welcher Plattform (iOS oder Android) eine Sitzung geführt wurde.

### 3.4 Technische Daten und Betriebsdaten

- KI-Nutzungsdaten: Anzahl der KI-Aufrufe, Token und geschätzte Kosten je Sitzung, je Monat und insgesamt, für die Spracherkennung die Anzahl der Aufrufe und ihre Kosten. Wir nutzen sie nur, um den Dienst vor Missbrauch zu schützen und unsere eigenen Kosten zu kontrollieren. Es sind interne Betriebsdaten und nicht Teil Ihres Datenexports.
- Abonnementdaten: Ihr Abo-Status und ob es sich verlängert, der Beginn des laufenden Nutzungsfensters, der Zeitpunkt des letzten Abgleichs mit RevenueCat, der Nutzungszähler des Fensters sowie zugehörige technische Angaben von RevenueCat (etwa Store und Umgebung des Kaufs); außerdem eine kurze technische Spur der letzten Anfragen, die wir abgelehnt haben, weil kein aktives Abonnement gefunden wurde (welche Funktion, wann), um fälschlich gezeigte Abo-Seiten zu untersuchen, und, falls gesetzt, eine individuelle Nutzungsgrenze.
- Server-Protokolle: siehe Abschnitt 3.6.
- Push-Token: Wenn Sie Mitteilungen erlauben, speichern wir je Gerät das Push-Token, das Apple (APNs) oder Google (Firebase Cloud Messaging) für die App auf diesem Gerät vergibt, eine Installationskennung, die die App selbst erzeugt, die Plattform (iOS oder Android) und wann das Gerät angemeldet und zuletzt gesehen wurde (Abschnitt 6).

### 3.5 Besondere Kategorien von Daten im freien Gespräch (Art. 9 DSGVO)

Wir fragen Sie nicht nach sensiblen Daten, und die App hat dafür keine Felder. Aber Eduvia ist ein freies Gespräch: **Sie entscheiden, worüber Sie sprechen**. Manche Übungen stellen Alltagsfragen zu Ihnen (woher Sie kommen, Ihr Alltag, ein Arztbesuch); Sie können immer kurz antworten, eine Antwort erfinden oder die Frage auslassen, und nichts hängt davon ab, dass die Antwort stimmt. Wenn Sie dem Tutor von Ihrer Gesundheit, Ihrer Herkunft, Ihrer Religion, Ihrem Aufenthaltsstatus oder anderen sensiblen Dingen erzählen, wird das Teil des Text-Transkripts und kann Teil des Tutor-Gedächtnisses werden. Was Sie sagen, geht in der neuen Version der App außerdem als Audio über OpenRouter an ElevenLabs, um in Text umgewandelt zu werden, und als Text an Google Gemini (Abschnitt 4); alle drei verarbeiten es nur dafür.

Wir verarbeiten solche Informationen, um das Gespräch zu führen, Ihnen die Sprache beizubringen und, in den engen Grenzen des Abschnitts 13, um Fehler zu untersuchen und den Tutor zu verbessern. Nicht für Werbung. Nicht, um Sie zu bewerten oder einzuordnen, außer für Ihr eigenes Lernen. Wir geben sie an niemanden weiter außer an die in Abschnitt 4 und 5 genannten Dienstleister, die sie nur in unserem Auftrag verarbeiten.

Rechtsgrundlage ist Ihre ausdrückliche Einwilligung nach Art. 9 Abs. 2 lit. a DSGVO. Sie erteilen sie bei der Anmeldung: Der Anmeldebildschirm der App zeigt den Satz "Mit dem Fortfahren stimmst du unseren Nutzungsbedingungen und der Datenschutzerklärung zu" mit Links zu beiden Texten, und mit dem Fortfahren stimmen Sie damit auch der in diesem Abschnitt beschriebenen Verarbeitung zu. Wir fragen Sie nicht nach diesen Informationen, und die App hat kein Feld dafür. Wir sagen Ihnen hier deutlich, dass alles, was Sie sagen, Teil des gespeicherten Transkripts wird und Teil des Tutor-Gedächtnisses werden kann, und Sie entscheiden, was Sie sagen. Sie können Ihre Einwilligung jederzeit widerrufen: Schreiben Sie uns, und wir löschen die betreffenden Gespräche und Gedächtniseinträge, oder löschen Sie Ihr Konto, womit alle Gespräche mit gelöscht werden; vorher können Sie Ihre Daten exportieren. Ein Widerruf wirkt für die Zukunft; die Verarbeitung bis dahin bleibt rechtmäßig.

Wir empfehlen, im Gespräch keine Informationen preiszugeben, die Sie nicht teilen möchten. Wenn Sie sich auf das Obige nicht verlassen möchten, liegt die praktische Kontrolle bei Ihnen und kostet Sie nichts: Sprechen Sie diese Themen nicht an. Der Tutor funktioniert ohne sie genauso. Das Tutor-Gedächtnis wird ausschließlich zur Personalisierung Ihrer Gespräche verwendet, insbesondere um an frühere Gespräche anzuknüpfen; eine Verwendung zu anderen Zwecken findet nicht statt.

Sie können jederzeit eine Kopie aller Ihrer Daten erhalten und Ihr Konto löschen; damit werden alle Gespräche gelöscht. Transkripte werden gespeichert, solange Ihr Konto besteht. In der App können Sie ein einzelnes Gespräch derzeit nicht selbst löschen; wenn Sie etwas Gesagtes entfernen möchten, schreiben Sie uns, und wir löschen das betreffende Gespräch oder den Gedächtniseintrag für Sie.

Praktischer Rat: Sagen Sie nichts, was nicht gespeichert werden soll.

### 3.6 Server-Protokolle und IP-Adressen

Unsere Server führen technische Protokolle, um Fehler zu finden und den Dienst zu schützen. Neben dem Zeitpunkt der Anfrage, der Art des Vorgangs, Fehlercodes, Ihrer Nutzerkennung, Sitzungskennungen und technischen Nutzungswerten können darin **kurze Ausschnitte Ihres Gesprächs mit dem Tutor** enthalten sein. Wir nutzen die Protokolle nicht, um Sie zu analysieren oder ein Profil zu erstellen: Sie dienen nur der Diagnose. Protokolle werden automatisch innerhalb von 7 Tagen gelöscht, auch nach einer Kontolöschung.

Unsere eigenen Server speichern und protokollieren keine IP-Adressen. Der vorgeschaltete Load Balancer unseres Hosting-Anbieters Hetzner kann IP-Adressen in seinen technischen Protokollen für kurze Zeit nach dessen Standardeinstellungen verarbeiten. Rechtsgrundlage: unser berechtigtes Interesse an Sicherheit und Diagnose (Art. 6 Abs. 1 lit. f DSGVO).

### 3.7 Verarbeitung auf Ihrem Gerät

- Die Sprachaktivitätserkennung (Voice Activity Detection) läuft vollständig auf Ihrem Telefon. Ein kleines neuronales Modell (Silero VAD) erkennt nur, wann Sie zu sprechen beginnen und aufhören. Es erkennt keine Wörter und sendet nichts. Unter iOS läuft es über die Bibliothek FluidAudio, unter Android über ONNX Runtime; in beiden Fällen bleibt es auf dem Gerät.
- Erinnerungen werden lokal auf Ihrem Telefon geplant (Abschnitt 6).
- Die App speichert Ihre Einstellungen und einige technische Merker auf Ihrem Telefon, zum Teil unter Ihrer Nutzerkennung: zum Beispiel Ihre Datenschutz-Entscheidungen, dass Sie den Hinweis zur Sprachverarbeitung bestätigt haben, welche Bedienhinweise gezeigt wurden, die Kennungen Ihrer letzten Sitzungen für die Frage nach einer Store-Bewertung, einen Zwischenstand Ihres Abo-Status und die Angaben für Ihre Erinnerungen (Serie, Lernminuten, Beispielwörter zur Wiederholung). Sie enthalten keine Gesprächsinhalte.
- Damit Audio ohne Verzögerung abgespielt wird und Bilder schnell erscheinen, hält die App temporäre Kopien auf Ihrem Telefon: gesprochene Sätze des Tutors und angehörte Wörter (unter iOS im Cache der App, wo ein Eintrag höchstens 24 Stunden wiederverwendet wird; unter Android nur der jeweils letzte Satz und das letzte Wort, bis der nächste sie ersetzt) und die Bilder der Bildbeschreibungen. In der Übung zu den Redemitteln liegt Ihre gesprochene Antwort kurz als temporäre Datei auf dem Telefon (Abschnitt 4). Die Exportdatei (Abschnitt 10) wird ebenfalls auf Ihrem Telefon erzeugt.
- Wenn Sie sich abmelden oder Ihr Konto löschen, löscht die App die temporären Audiokopien, die Exportdatei, die Zwischenkopie Ihres Abo-Status und die Ihrem Konto zugeordneten Merker. Einstellungen, die zum Gerät gehören und nichts über Ihre Gespräche enthalten, können bleiben, bis Sie die App löschen: Ihre Gesprächseinstellungen, die App-Sprache, wann die Frage nach einer Store-Bewertung zuletzt gestellt wurde, die Bilder der Bildbeschreibungen und unter Android die Lautstärke-Kalibrierung. Mit dem Löschen der App verschwindet alles. Unter Android ist die Sicherung der App-Daten in Ihrem Google-Konto (Auto Backup und Übertragung auf ein neues Gerät) abgeschaltet.
- Unter Android können die Geräuschunterdrückung, die Echounterdrückung und die Pegelregelung des Telefons das Mikrofonsignal bearbeiten, bevor es das Gerät verlässt, und die App merkt sich eine Lautstärke-Kalibrierung je Mikrofon oder Headset (erkannt am Namen des Geräts). Das bleibt auf Ihrem Telefon.

### 3.8 Kinder und Jugendliche

Eduvia ist für Personen ab 16 Jahren bestimmt. Wir erheben wissentlich keine Daten von Kindern unter 16 Jahren. Erfahren wir davon, löschen wir diese Daten umgehend.

### 3.9 Website geteduvia.com

Diese Website (mit der Datenschutzerklärung, den Nutzungsbedingungen, dem Impressum, dem Löschformular und dem Kontaktformular) liegt bei GitHub Pages, einem Dienst von GitHub, Inc. in den USA. Wenn Sie die Website aufrufen, protokolliert GitHub Ihre IP-Adresse aus Sicherheitsgründen. Für die Auslieferung der Website setzen wir GitHub ein; die Zugriffsprotokolle führt GitHub nach eigenen Regeln. Es gilt das [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), und GitHub ist nach dem EU-US Data Privacy Framework zertifiziert. Unsere eigene Rechtsgrundlage für das Hosting der Website bei GitHub ist unser berechtigtes Interesse an einem zuverlässigen und sicheren Betrieb (Art. 6 Abs. 1 lit. f DSGVO); die Website enthält keine Kontodaten, und für ihren Besuch müssen Sie keine Daten angeben.

Die Website lädt keine externen Schriftarten. Ohne Ihre Einwilligung setzt sie keine Cookies und enthält keine Analyse- oder Tracking-Werkzeuge; das einzige Analysewerkzeug, das Meta Pixel, läuft nur, wenn Sie im Cookie-Banner zustimmen (Abschnitt 3.11). Wenn Sie das Löschformular oder das Kontaktformular absenden, gehen Daten an unseren eigenen Server (Abschnitte 10 und 3.10). Die Schaltflächen App Store und Google Play tragen eine Kampagnenbezeichnung (den Namen der Anzeige, über die Sie auf die Website gekommen sind, sonst die Sprache der Website), damit Apple und Google uns sagen können, wie viele Installationen von der Website oder von einer Anzeige kamen; die Bezeichnung benennt eine Kampagne, nicht Sie, und auf Ihrem Gerät wird dafür nichts gespeichert.

### 3.10 Kontaktformular

Auf der Seite [Kontakt](https://geteduvia.com/contact/de/) können Sie uns eine Nachricht schreiben, als zweiten Weg neben der E-Mail. Was das Formular speichert, und sonst nichts: Ihren Namen, falls Sie einen angeben, Ihre E-Mail-Adresse, Ihre Nachricht und den Zeitpunkt des Absendens. Wir verwenden diese Angaben nur, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage Ihr Konto, Ihr Abonnement oder sonst einen Vertrag mit uns betrifft, und im Übrigen unser berechtigtes Interesse, Anfragen an uns zu beantworten (Art. 6 Abs. 1 lit. f DSGVO).

Die Nachricht liegt in unserer Datenbank in Frankfurt (Abschnitt 9) und wird **nach 60 Tagen automatisch gelöscht**, ob wir sie beantwortet haben oder nicht. **Unser Server speichert Ihre IP-Adresse dabei nicht.** Er hält sie nur im Arbeitsspeicher, um zu viele Nachrichten von derselben Quelle abzuweisen, und vergisst sie spätestens etwa eine Stunde, nachdem Sie das Formular zuletzt abgesendet haben. Was Sie eingeben, schreiben wir nicht in unsere Server-Protokolle. Ganz ohne IP-Adresse geht es technisch aber nicht: Der Load Balancer unseres Hosting-Anbieters verarbeitet IP-Adressen in seinen technischen Protokollen (Abschnitt 3.6), und GitHub Pages, wo diese Website mit dem Formular liegt, protokolliert IP-Adressen nach seinen eigenen Regeln (Abschnitt 3.9). Das Formular setzt keine Cookies und enthält kein Tracking. Ein für Menschen unsichtbares Feld hält automatisierte Spam-Einsendungen ab; eine Einsendung, in der dieses Feld ausgefüllt ist, wird nicht gespeichert.

**E-Mail.** Wenn Sie uns schreiben, verarbeiten wir Ihre Adresse und Ihre Nachricht, um zu antworten (Art. 6 Abs. 1 lit. b oder f DSGVO). Unser Postfach liegt bei Google. Wir löschen den Schriftwechsel spätestens 12 Monate nach Abschluss der Anfrage, soweit keine gesetzliche Aufbewahrungspflicht besteht.

### 3.11 Meta Pixel auf der Website (nur mit Ihrer Einwilligung)

Mit Ihrer Einwilligung verwendet diese Website das Meta Pixel, einen Dienst der Meta Platforms Ireland Limited, Block J, Serpentine Avenue, Dublin 4, Irland („Meta“). Wir nutzen es, um zu messen, wie gut unsere Werbung auf Facebook und Instagram wirkt. **Ohne Ihre Einwilligung wird das Pixel überhaupt nicht geladen**: Wenn Sie die Website öffnen, fragt zuerst ein Banner, und nichts von Meta läuft, bevor Sie „Alle akzeptieren“ wählen oder in den Cookie-Einstellungen „Marketing (Meta Pixel)“ einschalten.

Wenn Sie einwilligen, kann das Pixel Ihre IP-Adresse, Informationen über Ihren Browser und Ihr Gerät, die aufgerufenen Seiten dieser Website, die Seite, von der Sie gekommen sind, den Zeitpunkt Ihres Besuchs und zwei von uns festgelegte Ereignisse erfassen: dass eine Seite aufgerufen wurde und dass Sie auf die Schaltfläche App Store oder Google Play getippt haben (und auf welche der beiden). Dazu speichert das Pixel ein Cookie (_fbp) für bis zu 90 Tage auf Ihrem Gerät; sind Sie über einen Link in einer unserer Meta-Anzeigen gekommen, speichert es zusätzlich die Klick-Kennung aus diesem Link in einem Cookie (_fbc) für bis zu 90 Tage. Wenn Sie bei Facebook oder Instagram eingeloggt sind, kann Meta diese Daten Ihrem Konto zuordnen.

Was das Pixel nicht erhält: Auf den Seiten mit einem Formular (Kontaktformular und Löschformular) wird das Pixel nie geladen, sodass nichts, was Sie dort eingeben, an Meta gelangt. Wir nutzen weder die automatische Ereigniserkennung noch den automatischen erweiterten Abgleich von Meta, daher werden keine Formularinhalte, E-Mail-Adressen oder Telefonnummern an Meta gesendet. Das Pixel wird nur auf dieser Website eingesetzt, nie in der App.

**Rechtsgrundlage.** Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, §25 Abs. 1 TDDDG). Sie können sie jederzeit mit Wirkung für die Zukunft über den Link „Cookies“ unten auf jeder Seite dieser Website widerrufen. Beim Widerruf laden wir das Pixel nicht mehr und löschen die Cookies _fbp und _fbc aus Ihrem Browser.

**Gemeinsame Verantwortlichkeit.** Für die Erhebung der Daten auf dieser Website und ihre Übermittlung an Meta sind wir und Meta gemeinsam Verantwortliche nach Art. 26 DSGVO. Das Wesentliche der Vereinbarung finden Sie unter <https://www.facebook.com/legal/controller_addendum>. Sie können Ihre Rechte uns gegenüber oder gegenüber Meta geltend machen; nach dieser Vereinbarung ist Meta dafür zuständig, Anfragen zu den Daten zu beantworten, die es nach der Übermittlung hält, und Sie können sich jederzeit auch an uns wenden. Für die weitere Verarbeitung der Daten nach der Übermittlung ist allein Meta verantwortlich; sie ist in der Datenrichtlinie von Meta beschrieben: <https://www.facebook.com/privacy/policy>.

**Übermittlung in Drittländer.** Meta kann die Daten an Meta Platforms, Inc. in den USA übermitteln. Meta Platforms, Inc. ist nach dem EU-US Data Privacy Framework zertifiziert, das die Europäische Kommission als angemessenes Schutzniveau anerkannt hat (Art. 45 DSGVO).

Damit Ihre Entscheidung respektiert wird, speichert die Website Ihre Einwilligungsentscheidung (mit Datum) im lokalen Speicher Ihres Browsers. Das ist dafür unbedingt erforderlich (§25 Abs. 2 Nr. 2 TDDDG); der Eintrag bleibt, bis Sie Ihre Browserdaten löschen, und wird nie an uns oder an Dritte gesendet.

## 4. Was wir an Google Gemini, OpenRouter und ElevenLabs senden

Der KI-Tutor arbeitet mit Googles Gemini-Modellen. Für jede Übungssitzung enthält die Anfrage an Gemini:

- Ihren Namen, damit der Tutor Sie ansprechen kann,
- Ihr CEFR-Niveau und Ihre Muttersprache,
- Ihre Interessen und Ihr Lernziel, einschließlich des Freitexts und des Prüfungsnamens, falls Sie einen angegeben haben,
- den jüngsten Kontext: wie viele Tage seit Ihrem letzten Gespräch vergangen sind, worüber Sie gesprochen haben, und die persönlichen Fakten aus dem Tutor-Gedächtnis,
- offene Themen, nach denen gefragt werden kann, und Themen, die Sie abgelehnt haben,
- Ihre wiederkehrenden Grammatik-Schwachstellen, damit der Tutor Übung ins Gespräch einweben kann,
- den Szenario-Kontext: die Rolle des Tutors, die Situation und Ihre Ziele,
- **was Sie sagen**: in der neuen Version der App den Text jeder Äußerung, wie die Spracherkennung ihn erkannt hat (siehe "Spracherkennung über OpenRouter und ElevenLabs" unten), zusammen mit den Hinweisen unserer eigenen Grammatikprüfung zu dieser Äußerung, und nur wenn die Erkennung für eine Äußerung fehlschlägt, stattdessen das Audio dieser Äußerung; in älteren Versionen der App, und solange Sie den Hinweis zur Sprachverarbeitung nicht bestätigt haben, **das Audio jeder Äußerung, die Sie sprechen**; wenn Sie eine Nachricht tippen, statt zu sprechen, den getippten Text,
- Ihre letzten Äußerungen in der Sitzung.

Wird ein Gespräch länger, fasst ein eigener Gemini-Aufruf die älteren Gesprächsrunden zu einer kurzen Zusammenfassung zusammen, damit der Kontext kurz bleibt. Diese Anfrage enthält die älteren Runden des Gesprächs als Text; die Zusammenfassung wird mit der Sitzung gespeichert (Abschnitt 3.3).

Außerhalb einer laufenden Sitzung nutzen wir Gemini außerdem für:

- Text, den Sie von der App übersetzen lassen,
- die Hilfen, die Sie im Gespräch antippen: für einen Antwortvorschlag die letzten sechs Zeilen des Gesprächs (Ihre und die des Tutors), Ihr Niveau, Ihre App-Sprache und das Thema; für eine Worterklärung das angetippte Wort mit seinem Satz (das kann ein Satz von Ihnen sein),
- in der Übung zu den Redemitteln das Audio Ihrer gesprochenen Antwort, damit Gemini sie in Text umwandelt und wir sie mit der Wendung vergleichen können; die Aufnahme liegt dabei nur kurz in einer temporären Datei und wird danach gelöscht (siehe "Was mit Ihrer Stimme passiert" unten),
- die Erzeugung von Reader-Texten (die Anfrage enthält Ihr Niveau und, falls gewählt, ein Thema),
- die Auswertung nach der Sitzung: das vollständige Sitzungs-Transkript zusammen mit Ihren gespeicherten Fakten, Ihren wiederkehrenden Schwachstellen und den Szenario-Zielen,
- Ihre gespeicherten Wörter: um Wortkarten zu vervollständigen, senden wir Ihre gespeicherten Wörter zusammen mit dem Satz, aus dem jedes Wort stammt,
- Ihren Namen: für den "aussprechbaren Namen" (Abschnitt 3.1) senden wir den Namen aus Ihrem Profil einmal beim Onboarding und bei jeder Änderung,
- eine kurze Anfrage, die einen Niveauwechsel in einen Satz Rückmeldung verwandelt (sie enthält nur die beiden Niveaus und Ihre App-Sprache).

**Was wir NICHT an Gemini senden:** Ihre E-Mail-Adresse, Ihre Firebase-Nutzerkennung, Gerätekennungen, Zahlungsinformationen oder Abonnementdaten.

### Wo diese Verarbeitung stattfindet

Ihre Kontodaten werden in Google Cloud Firestore in der Region Frankfurt (Deutschland, EU) gespeichert. Unsere API und die Sprachsynthese laufen auf Hetzner-Servern in Deutschland. Während des Gesprächs prüft unser eigenes Grammatikprüfprogramm den Text Ihrer deutschen Äußerungen, damit die Auswertung Ihre Fehler zuverlässiger findet. Es ist ein von uns selbst trainiertes Modell, läuft auf Hetzner-Servern in Deutschland und in Helsinki (Finnland, EU), ist nur über unser internes Netz erreichbar und speichert und protokolliert Ihre Sätze nicht; seine Hinweise werden mit Ihrem Transkript in Frankfurt gespeichert (Abschnitt 3.3). In der neuen Version der App wird Ihre Sprache über OpenRouter von ElevenLabs in Text umgewandelt (siehe unten). Für die Erzeugung der Tutor-Antworten, und für das Verstehen von Sprache überall dort, wo diese Spracherkennung nicht zum Einsatz kommt oder fehlschlägt, nutzen wir Googles Gemini-Modell über Vertex AI. Seit dem 22. September 2026 werden alle Anfragen an Gemini (das laufende Gespräch ebenso wie die Auswertung und die übrigen oben genannten Aufrufe) in der EU-Region von Google Cloud verarbeitet. Grundlage ist das Google Cloud Data Processing Addendum, mit dem Google als unser Auftragsverarbeiter tätig ist. Google verwendet Ihre Daten nicht zum Training seiner Modelle.

### Was Google mit den Anfragen tut

Google speichert den Inhalt einer Anfrage nicht dauerhaft, hält ihn aber kurzzeitig vor. Das sollen Sie wissen:

- **Zwischenspeicher bis zu 24 Stunden.** Google hält Anfragedaten bis zu 24 Stunden in einem Zwischenspeicher im Arbeitsspeicher, der nur unserem Projekt zugeordnet und von anderen Google-Kunden getrennt ist. Das macht die Antworten des Tutors schneller und günstiger.
- **Missbrauchskontrolle bis zu 90 Tage.** Wenn Googles automatische Sicherheitsfilter eine Anfrage als möglichen Missbrauch einstufen, kann Google diese Anfrage bis zu 90 Tage protokollieren, um den Missbrauch zu prüfen, ebenfalls in der EU-Region.
- **Nie für Training.** Weder der Zwischenspeicher noch diese Protokolle werden zum Training von Modellen verwendet.

### Spracherkennung über OpenRouter und ElevenLabs

Dieser Abschnitt gilt für die neue Version der App, und erst, nachdem Sie den Hinweis zur Sprachverarbeitung bestätigt haben, den sie vor dem ersten Sprechen zeigt. Während Sie sprechen, schickt unser Server das Audio Ihrer Äußerung in Abschnitten, die er an Sprechpausen schneidet, an OpenRouter, Inc. (New York, USA); ein kurzer Abschnitt kann zusammen mit dem folgenden noch einmal gesendet werden, damit kein Wort zerschnitten wird. OpenRouter ist ein Vermittlungsdienst für KI-Modelle und leitet jede Anfrage an das Spracherkennungsmodell "Scribe v2" von ElevenLabs weiter (Eleven Labs Inc., New York, USA). Zurück kommt der erkannte Text; dieser Text ist Ihre Zeile im Transkript, und ihn erhält der Tutor.

- **Was OpenRouter und ElevenLabs erhalten:** nur das Audio der Abschnitte Ihrer Äußerung und technische Angaben zur Anfrage (das Modell, die Sprache Deutsch, das Audioformat und unsere Vorgaben zur Weiterleitung). Die Anfrage kommt von unserem Server, nicht von Ihrem Telefon: Sie erhalten **weder Ihren Namen noch Ihre E-Mail-Adresse, Ihre Nutzerkennung, eine Sitzungskennung, Ihre IP-Adresse oder eine Gerätekennung**.
- **Keine Aufbewahrung.** Wir lassen jede Anfrage ausschließlich an Anbieter weiterleiten, die nach den Angaben von OpenRouter keine Daten speichern ("Zero Data Retention"). OpenRouter bewahrt Audio und Text nach der Antwort nicht auf, abgesehen von einer kurzen technischen Zwischenspeicherung, die für die Übertragung nötig ist; ElevenLabs ist für dieses Modell bei OpenRouter als Anbieter ohne Datenspeicherung eingetragen. Ausgenommen sind nur Fälle, in denen ein Gesetz die Aufbewahrung verlangt oder in denen OpenRouters automatische Prüfung einen Inhalt als mögliche Darstellung sexuellen Kindesmissbrauchs einstuft.
- **Nie für Training.** Nach ihren vertraglichen Zusagen verwenden weder OpenRouter noch ElevenLabs Ihre Aufnahmen zum Training von Modellen; wir haben das in unserem OpenRouter-Konto und in jeder Anfrage ausgeschlossen. Niemand erstellt daraus eine Stimmkopie oder ein Stimmprofil.
- **Was OpenRouter festhält:** technische Angaben zu jeder Anfrage (Zeitpunkt, IP-Adresse unseres Servers, Modell, Anbieter, Dauer des Audios) für Abrechnung und Betrieb. Diese Angaben enthalten keinen Inhalt Ihrer Äußerung und nichts, was OpenRouter Ihnen als Person zuordnen könnte. OpenRouter bewahrt sie so lange auf, wie es vernünftigerweise nötig ist; eine feste Frist nennt OpenRouter nicht.
- **Ort und Garantien.** Die Spracherkennung kann in den USA oder im Vereinigten Königreich stattfinden; einen genauen Ort sagt uns weder OpenRouter noch ElevenLabs verbindlich zu, und eine Verarbeitung in der EU ist für dieses Modell nicht verfügbar. OpenRouter ist unser Auftragsverarbeiter (Art. 28 DSGVO) nach seinem Data Processing Agreement, ElevenLabs ist Unterauftragsverarbeiter von OpenRouter. Die Übermittlung an OpenRouter in die USA stützt sich auf die Standardvertragsklauseln der Europäischen Kommission (Modul 2), die Teil dieses Data Processing Agreement sind (Art. 46 Abs. 2 lit. c DSGVO). Eleven Labs Inc. ist nach eigenen Angaben nach dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO); für das Vereinigte Königreich gilt ein Angemessenheitsbeschluss der Europäischen Kommission (Art. 45 DSGVO).
- **Wenn die Erkennung fehlschlägt.** Antwortet die Spracherkennung für eine Äußerung nicht rechtzeitig oder mit einem Fehler, geht das Audio dieser einen Äußerung an Gemini in der EU. Hört sie nur Geräusche und kein Wort, wird das Audio nicht an Gemini gesendet; der Tutor bittet Sie dann, es zu wiederholen.
- **Bevor Sie zum ersten Mal sprechen**, zeigt die App einen kurzen Hinweis, dass ElevenLabs über OpenRouter Ihre Sprache in Text umwandelt; Ihre Bestätigung speichern wir (Abschnitt 3.1). Solange Sie ihn nicht bestätigt haben, senden wir nichts an OpenRouter oder ElevenLabs; Ihre Sprache geht dann wie in älteren Versionen der App an Gemini in der EU.

### Was mit Ihrer Stimme passiert

In der neuen Version der App geht Ihr Audio über OpenRouter an ElevenLabs, wird dort in Text umgewandelt und danach nicht aufbewahrt (siehe oben). In älteren Versionen der App, solange Sie den Hinweis zur Sprachverarbeitung nicht bestätigt haben, wenn die Umwandlung für eine Äußerung fehlschlägt und in der Übung zu den Redemitteln geht das Audio als Teil der Anfrage an Gemini; bei Google gilt dafür dasselbe wie für jede andere Anfrage: Es kann bis zu 24 Stunden im Zwischenspeicher liegen und, falls die Sicherheitsfilter anschlagen, bis zu 90 Tage zur Missbrauchskontrolle protokolliert werden; nie für Training. Wir selbst bewahren Ihr Audio nie auf, weder in Dateien noch in unserer Datenbank. Im Gespräch liegt es nur im Arbeitsspeicher. Die einzige Ausnahme ist die Übung zu den Redemitteln: Dort hält die App Ihre gesprochene Antwort (höchstens etwa 15 Sekunden) als temporäre Datei auf Ihrem Telefon, damit Sie sie anhören und bei einem Fehler erneut senden können, und löscht sie, wenn Sie zur nächsten Karte gehen oder die Übung schließen; unser Server hält die Aufnahme während der Prüfung für einen Moment in einer temporären Datei, um zu messen, ob etwas gesprochen wurde, und löscht sie sofort. Bei uns gespeichert wird nur das Text-Transkript.

Weder wir noch OpenRouter, ElevenLabs oder Google erstellen Stimmprofile, und niemand nutzt Ihre Stimme, um Sie zu identifizieren. Ihre Stimme wird nur verarbeitet, um zu verstehen, was Sie gesagt haben.

## 5. Wer sonst Daten erhält

Wir setzen die folgenden Anbieter ein, um die App zu betreiben.

| Anbieter | Rolle | Was er erhält | Standort und Garantien |
| --- | --- | --- | --- |
| Google: Firebase Authentication und Google Sign-In | Anmeldung, auf beiden Plattformen | Nutzerkennung, E-Mail, Anmeldemethode und Zeitpunkt | Globale (US-)Infrastruktur; Google Cloud DPA, SCC, EU-US Data Privacy Framework |
| Google: Cloud Firestore | Hauptdatenbank | Alle Konto- und Lerndaten | Frankfurt (europe-west3), EU |
| Google: Vertex AI (Gemini) | Tutor-Antworten, Sitzungsauswertung; Sprachverstehen überall dort, wo die Spracherkennung über OpenRouter nicht zum Einsatz kommt oder fehlschlägt (Abschnitt 4) | Text Ihrer Äußerungen oder, in den in Abschnitt 4 genannten Fällen, ihr Audio, sowie der in Abschnitt 4 genannte Kontext | EU-Region; Google Cloud DPA; kein Modelltraining; Zwischenspeicher bis 24 Stunden, Missbrauchsprotokoll bis 90 Tage nur bei Treffer der Sicherheitsfilter (Abschnitt 4) |
| OpenRouter, Inc. | Vermittlung der Spracherkennung in der neuen Version der App: leitet das Audio Ihrer Äußerungen an ElevenLabs weiter und den Text zurück (Abschnitt 4) | Nur das Audio Ihrer Äußerungen, ohne Name, E-Mail-Adresse, Nutzerkennung, Sitzungskennung, IP-Adresse oder Gerätekennung | USA; Data Processing Agreement (Art. 28 DSGVO) mit Standardvertragsklauseln (Modul 2); Zero Data Retention: keine Aufbewahrung nach der Antwort; kein Modelltraining |
| Eleven Labs Inc. (ElevenLabs), Unterauftragsverarbeiter von OpenRouter | Spracherkennung: Umwandlung Ihrer Sprache in Text (Abschnitt 4) | Das von OpenRouter weitergeleitete Audio, ohne Konto- oder Gerätekennungen | USA oder Vereinigtes Königreich, genauer Ort nicht zugesagt; bei OpenRouter als Anbieter ohne Datenspeicherung eingetragen; kein Modelltraining; EU-US Data Privacy Framework (nach eigenen Angaben zertifiziert), für das Vereinigte Königreich Angemessenheitsbeschluss |
| Google Cloud: BigQuery (Frankfurt) | Speicher für unsere eigene Nutzungsstatistik | Schritte in der App mit einer zufälligen Kennung, ohne Name, E-Mail-Adresse und Gesprächsinhalte (Abschnitt 7) | DPA, Speicherung in der EU, SCC, DPF |
| Google: Firebase Analytics | Produktanalyse in älteren Versionen der App | App-Ereignisse, nur mit Ihrer Einwilligung (Abschnitt 7) | DPA, SCC, DPF |
| Google: Firebase Cloud Messaging (Android) und Apple: Push-Dienst APNs (iOS) | Zustellung von Push-Mitteilungen, nur wenn Sie Mitteilungen erlauben (Abschnitt 6) | Das Push-Token Ihres Geräts und den Inhalt der Mitteilung | Google: DPA, SCC, DPF; Apple: USA, nach Apples eigenen Bedingungen |
| Google: Firebase Crashlytics | Absturzberichte | Absturz- und Fehlerberichte: Stacktraces, Gerätemodell, OS- und App-Version, Zustand des Geräts in diesem Moment, Breadcrumb-Ereignisse (die letzten Bildschirme und App-Ereignisse) und technische Kontextschlüssel einschließlich Nutzer- und Sitzungskennung (Abschnitt 7); dazu bei jedem App-Start eine Firebase-Installationskennung, die die Firebase-SDKs zur Identifizierung dieser Installation erzeugen. Das Abschalten der Absturzberichte beendet die Berichte; die Installationskennung kann von den Firebase-SDKs weiterhin erzeugt werden | DPA, SCC, DPF |
| Hetzner Online GmbH | Hosting unserer API, der Sprachsynthese und unserer Grammatikprüfung | Datenverkehr während der Übertragung (einschließlich der IP-Adressen am Load Balancer) sowie die technischen Protokolle unserer Server aus Abschnitt 3.6 (ohne IP-Adressen; möglicherweise kurze Gesprächsausschnitte), 7 Tage aufbewahrt; keine Datenbank mit Ihren Daten | Deutschland und Finnland, EU; Auftragsverarbeitungsvertrag (AV-Vertrag) |
| RevenueCat, Inc. | Abonnementverwaltung (Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO, Bereitstellung der Kauf- und Wiederherstellungsfunktion; der dafür nötige Zugriff auf das Gerät ist unbedingt erforderlich, § 25 Abs. 2 Nr. 2 TDDDG) | Ab dem ersten Start der App, noch vor der Anmeldung, eine anonyme Kennung, die das SDK von RevenueCat für diese Installation erzeugt; nach der Anmeldung die von uns erzeugte interne Kundenkennung (rcAppUserId), die vom jeweiligen Store gemeldete Kauf- und Verlängerungshistorie sowie technische Standarddaten, die das SDK mit jeder Anfrage sendet (Gerätemodell, Store-Land, App-Version, IP-Adresse und unter iOS die Herstellerkennung (IDFV)). Eine Werbekennung wird auf keiner der beiden Plattformen übermittelt (Abschnitt 7) | USA; SCC |
| Apple Inc. | "Mit Apple anmelden", auf beiden Plattformen (unter Android öffnet sich dafür Apples Anmeldeseite in einem Browser-Tab über Googles Firebase Authentication; Apple und Google erhalten dann auch, was ein Browser beim Öffnen einer Seite sendet, etwa IP-Adresse und Browserangaben); App Store und In-App-Kauf, für Käufe unter iOS | Bei der Anmeldung: dass und wann Sie sich authentifiziert haben, Ihre Apple-ID sowie die E-Mail-Adresse oder Apple-Weiterleitungsadresse, die Sie an uns freigeben. Bei Käufen: Zahlungsdaten (wir sehen sie nie) | USA; nach Apples eigenen Bedingungen |
| Google (Google Play) | Google Play Store und Google Play Billing, für Käufe unter Android; das Bewertungsfenster, das Google Play in der App zeigen kann | Zahlungsdaten (wir sehen sie nie); was Sie im Bewertungsfenster eingeben, geht an Google, nicht an uns | Nach Googles eigenen Bedingungen |
| Google (Gmail) | Unser E-Mail-Postfach (Abschnitt 3.10) | Ihre E-Mail-Adresse und den Inhalt des Schriftwechsels, wenn Sie uns schreiben | Globale (US-)Infrastruktur; EU-US Data Privacy Framework |
| GitHub, Inc. (GitHub Pages) | Hosting dieser Website, als eigenständig Verantwortlicher (Abschnitt 3.9) | IP-Adressen der Website-Besucher | USA; GitHub Privacy Statement, EU-US Data Privacy Framework |
| Meta Platforms Ireland Limited | Messung unserer Werbung auf Facebook und Instagram über das Meta Pixel auf dieser Website, nur mit Ihrer Einwilligung; gemeinsam mit uns verantwortlich (Abschnitt 3.11) | IP-Adresse, Browser- und Geräteinformationen, aufgerufene Seiten, Seitenaufrufe und Tipps auf die Store-Schaltflächen, Cookies _fbp und _fbc | Irland, EU; Weiterübermittlung an Meta Platforms, Inc. in den USA nach dem EU-US Data Privacy Framework |

Übermittlungen außerhalb der EU und des EWR stützen sich auf die Standardvertragsklauseln der Europäischen Kommission und, soweit anwendbar, auf die Zertifizierung unserer Anbieter nach dem EU-US Data Privacy Framework. Eine Kopie der Garantien, die für eine bestimmte Übermittlung gelten, erhalten Sie unter <thevaltorna@gmail.com>.

Wir verkaufen Ihre personenbezogenen Daten nicht und geben sie nicht an Prüfungsanbieter oder Sprachschulen weiter. An Behörden geben wir Daten nur heraus, wenn uns ein Gesetz oder eine gerichtliche Anordnung im Einzelfall dazu verpflichtet; von uns aus melden wir nichts an Ausländerbehörde, Jobcenter oder BAMF.

## 6. Erinnerungen und Push-Mitteilungen

Alle Erinnerungen (die tägliche Erinnerung, Streaks, Wochenfortschritt, fällige Wörter und die Erinnerung zwei Tage vor dem Ende eines kostenlosen Probezeitraums) werden von der App **auf Ihrem Telefon** über das Mitteilungssystem Ihres Telefons geplant. Diese Erinnerungen funktionieren auch offline. Zusätzlich meldet die App ab dieser Version, wenn Sie Mitteilungen erlauben, das Push-Token Ihres Geräts bei unserem Server an, damit wir Ihnen Mitteilungen von unserem Server senden können: Mitteilungen zum Dienst und zu Ihrem Lernen. Werbliche Mitteilungen senden wir nicht; dafür bräuchten wir Ihre gesonderte Einwilligung. Zugestellt werden sie unter iOS über Apples Push-Dienst (APNs) und unter Android über Firebase Cloud Messaging von Google; beide erhalten dafür das Token und den Inhalt der Mitteilung. Rechtsgrundlage ist Ihre Erlaubnis für Mitteilungen (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die Sie jederzeit in den Einstellungen Ihres Telefons widerrufen können; dann erhalten Sie keine Mitteilungen mehr. Das bereits angemeldete Token bleibt dabei auf unserem Server gespeichert, bis Sie Ihr Konto löschen; auf Ihre Nachricht hin löschen wir es früher. Das Token wird zusammen mit Ihrem Konto gelöscht.

Die Mitteilungserlaubnis steuern Sie jederzeit in den Einstellungen Ihres Telefons: unter iOS in Einstellungen → Eduvia → Mitteilungen, unter Android in Einstellungen → Apps → Eduvia → Benachrichtigungen.

## 7. Analyse und Absturzberichte

Das sind verschiedene Dinge mit verschiedenen Regeln.

### Nutzung der App: unsere eigene Statistik

Dieser Abschnitt gilt ab der App-Version, die Sie im Onboarding fragt: „Hilfst du uns, Eduvia besser zu machen?“ oder Ihnen diese Statistik nach dem Update anzeigt. Vorher zählen wir auf diese Weise nichts. Es gibt zwei getrennte Teile, beide ohne Gesprächsinhalte, ohne Ihren Namen, ohne E-Mail-Adresse und ohne Werbung.

**1. Grundlegende Schritte: an, abschaltbar.**

- Unser Server zählt, welche Schritte erreicht werden: Seiten des Onboardings und der Einführung, Beginn und Ende eines Gesprächs (mit Art und Zahl der Äußerungen), Übungen, geöffnete Auswertungen, die Abo-Seite sowie Beginn, Verlängerung und Ende eines Abonnements. Er nutzt dafür Anfragen, die die App für ihre Funktion ohnehin sendet.
- Dazu gehören: Zeitpunkt, Plattform, App-Version, App-Sprache, Niveau, Tage seit der Anmeldung und die Testgruppe (siehe unten).
- Zweck: Schwachstellen der App finden und Verbesserungen vergleichen. Rechtsgrundlage: unser berechtigtes Interesse daran (Art. 6 Abs. 1 lit. f DSGVO).
- **Sie können jederzeit widersprechen**, ohne Gründe: mit dem Schalter „App-Nutzung“ in Ihrem Profil. Wenn Sie der Analyse früher widersprochen haben, zählen wir nichts, bis Sie den Schalter selbst einschalten.

**2. Wie Sie die App bedienen: aus, bis Sie zustimmen.**

- Nur wenn Sie im Onboarding oder im Profil („Eduvia verbessern helfen“) Ja sagen, sendet die App auch, welche Bildschirme Sie öffnen, was Sie antippen und wie lange Sie dort bleiben, zusammen mit einer zufälligen Kennung der Installation.
- Rechtsgrundlage: Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Sie können sie jederzeit im Profil widerrufen. Ein Nein beendet nur diesen Teil; die grundlegenden Schritte schalten Sie mit dem Schalter „App-Nutzung“ aus.

**Für beide Teile gilt:**

- Die Einträge tragen eine zufällige Kennung statt Ihrer Nutzerkennung. Die Zuordnung liegt nur in Ihrem Konto; wir brauchen sie für den Schalter, die Testgruppe und die Löschung. Wir werten nur Summen aus und erstellen keine Profile einzelner Personen.
- Die Einträge liegen in Google Cloud BigQuery in Frankfurt (Deutschland, EU) und werden nach 90 Tagen gelöscht. Tagessummen ohne Kennung können länger bleiben. Wenn Sie Ihr Konto löschen, löschen wir auch Ihre Einträge.
- Alle Funktionen und Ihr Abonnement sind unabhängig von diesen Schaltern.

### Vergleich zweier Versionen (A/B-Tests)

Manchmal zeigen wir zwei Versionen eines Bildschirms, zum Beispiel der Abo-Seite, um zu sehen, welche verständlicher ist. Ihr Konto wird dafür zufällig einer Gruppe zugeordnet; wir speichern die Gruppe und den Zeitpunkt in Ihrem Konto und vergleichen nur Summen der Gruppen, auch der Käufe. Preise und Leistungen sind in beiden Gruppen gleich. Rechtsgrundlage: unser berechtigtes Interesse, die App zu verbessern (Art. 6 Abs. 1 lit. f DSGVO); Sie können widersprechen, indem Sie uns schreiben (Abschnitt 17).

### Firebase Analytics: nur in älteren Versionen der App

Die neueste Version der App sendet nichts mehr an Firebase Analytics. In älteren Versionen gilt weiterhin:

- **Standardmäßig aus.** Firebase Analytics erhebt nichts, bis Sie aktiv zustimmen.
- Sie entscheiden im Onboarding und können Ihre Meinung jederzeit mit dem Schalter in Ihrem Profil ändern.
- Rechtsgrundlage: Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und §25 Abs. 1 TDDDG).
- Wenn Sie zustimmen, erhebt Firebase Analytics:
  - welche Bildschirme Sie öffnen und wie oft,
  - wann eine Sitzung beginnt und endet,
  - was Sie in der App tun, zum Beispiel eine Sitzung starten, ein Wort speichern oder die Abo-Seite öffnen,
  - niemals Ihre Gespräche, Ihre Stimme oder Ihren Namen,
  - und automatisch die technischen Daten, die jede Firebase-Analytics-Installation sendet: eine App-Instanz-Kennung, Ihr Gerätemodell, Betriebssystem und App-Version, die App-Sprache sowie das ungefähre Land, das Google aus Ihrer IP-Adresse ableitet.
- Wenn Sie zustimmen, werden Analyse-Ereignisse mit Ihrer Nutzerkennung verknüpft, damit Ihre Nutzung über Ihre Geräte hinweg nur einmal zählt; mit dem Widerruf endet das.
- Ihre Entscheidung wird mit Datum gespeichert und mit Ihrem Konto abgeglichen, sodass sie eine Neuinstallation der App übersteht.
- Werbesignale sind deaktiviert: keine Werbekennungen (unter iOS die IDFA, unter Android die Advertising ID), keine Werbepersonalisierung, kein App-übergreifendes Tracking und keine Tracking-Abfragen. Unter Android entfernt die App die Berechtigungen für die Werbekennung, die ihre Drittanbieter-Bibliotheken sonst hinzufügen würden, aktiv; die Kennung steht der App damit gar nicht zur Verfügung. Wir verfolgen Sie nicht.
- Die Aufbewahrung der Analysedaten bei Google ist auf 2 Monate eingestellt.

### Firebase Crashlytics: standardmäßig an, abschaltbar

- Zweck: den Dienst am Laufen halten. Ein Absturzbericht zeigt uns, was kaputtgegangen ist.
- **Standardmäßig an.** Rechtsgrundlage für die Berichte ist unser berechtigtes Interesse an einem stabilen und sicheren Dienst (Art. 6 Abs. 1 lit. f DSGVO); Sie können dem jederzeit und ohne Angabe von Gründen mit dem Schalter unten widersprechen. Für das Speichern und Auslesen der dafür nötigen Informationen auf Ihrem Gerät stützen wir uns auf § 25 Abs. 2 Nr. 2 TDDDG: Wir halten das für unbedingt erforderlich, um die App, die Sie nutzen möchten, stabil und sicher bereitzustellen. Wir wissen, dass diese Einordnung nicht von allen Aufsichtsbehörden geteilt wird; deshalb gibt es den Schalter, und deshalb beschreiben wir unten genau, was ein Bericht enthält.
- **Sie können jederzeit widersprechen**: Schalten Sie die Absturzberichte in Ihrem Profil unter Datenschutz aus.
- Ein Bericht enthält den Absturz-Stacktrace, Ihr Gerätemodell, die OS- und App-Version, den Zustand des Geräts in diesem Moment (freier Arbeitsspeicher und Speicherplatz, Bildschirmausrichtung, ob das Gerät gerootet ist), Breadcrumb-Ereignisse sowie technische Kontextschlüssel wie den aktiven Bildschirm und Tab, den Sitzungsmodus und die Sitzungskennung, die App-Sprache, den Stand der Berechtigungen und des Mikrofons und Ihre aktuelle Niveau-Einschätzung. Breadcrumb-Ereignisse sind eine kurze technische Spur dessen, was die App vor dem Fehler getan hat: welche Bildschirme und Tabs geöffnet wurden und App-Ereignisse wie der Beginn oder das Ende einer Sitzung (mit Modus, Szenario-Kennung und Sitzungskennung), das Speichern eines Wortes oder das Öffnen der Abo-Seite. Diese Spur ist Teil eines Berichts, auch wenn die Analyse ausgeschaltet ist; sie enthält nie, was Sie oder der Tutor gesagt haben, und nie Ihren Namen. Die App meldet auch behebbare Fehler (non-fatal) mit demselben technischen Kontext; bei einer fehlgeschlagenen Anfrage nennt der Bericht die Art der Anfrage und den Fehlercode, nie ihren Inhalt. Berichte sind mit Ihrer Nutzerkennung verknüpft, damit wir von Ihnen gemeldete Probleme untersuchen können.
- Ihre Entscheidung wird mit Datum gespeichert und mit Ihrem Konto abgeglichen.
- Absturzberichte werden von Google 90 Tage aufbewahrt (Firebase-Standard).

## 8. Rechtsgrundlagen im Überblick

- **Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO)**: alles, was nötig ist, um den von Ihnen gewünschten Dienst zu erbringen: Übungssitzungen einschließlich der Verarbeitung Ihrer Sprachdaten (auch ihrer Umwandlung in Text über OpenRouter und ElevenLabs), Transkripte, Tutor-Gedächtnis, Rückmeldungen und Auswertungen, Wortschatz und Fortschritt, Personalisierung, Abonnementverwaltung sowie Export und Löschung in der App. Die Sprachverarbeitung ist für einen Sprachtutor technisch notwendig, und jede Aufnahme geschieht innerhalb einer Sitzung, die Sie gestartet haben.
- **Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, §25 Abs. 1 TDDDG)**: wie Sie die App bedienen (in älteren Versionen Firebase Analytics), eine eigene Entscheidung auf einem eigenen Bildschirm; das Meta Pixel auf dieser Website, über das Sie im Cookie-Banner entscheiden (Abschnitt 3.11). **Ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a DSGVO)**: sensible Informationen, die Sie im Gespräch von sich aus teilen; Sie erteilen die Einwilligung bei der Anmeldung, indem Sie dieser Erklärung zustimmen, und wir sagen Ihnen in Abschnitt 3.5 genau, was passiert (Sie entscheiden, was Sie sagen).
- **Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO)**: Absturzberichte und die grundlegenden Schritte unserer Nutzungsstatistik (beide mit Schalter für Ihren Widerspruch), der Vergleich zweier Versionen der App (Abschnitt 7), Sicherheit und Missbrauchsschutz, Server-Protokolle und interne KI-Nutzungsdaten zur Kostenkontrolle, der Nachweis, dass wir Sie vor dem ersten Sprechen über die Sprachverarbeitung informiert haben (Abschnitt 3.1), sowie die Auswertung der Nutzung der App und, wo nötig, einzelner Gespräche, um Eduvia zu verbessern und zu verstehen, warum Menschen ihr Abonnement beenden (Abschnitt 13).
- **Rechtliche Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO)**: soweit Gesetze eine Verarbeitung verlangen.

So widerrufen oder widersprechen Sie: App-Nutzung, Hilfe beim Verbessern und Analyse in älteren Versionen über die Schalter in Ihrem Profil; das Meta Pixel über den Link „Cookies“ unten auf jeder Seite dieser Website; Absturzberichte im Profil unter Datenschutz; Mitteilungen und Mikrofon in den Einstellungen Ihres Telefons (ohne Mikrofon funktionieren die Sprachfunktionen nicht mehr, alles andere weiter); sensible Themen, indem Sie sie nicht ansprechen, uns um die Löschung einzelner Gespräche bitten oder Ihr Konto löschen. Ein Widerruf wirkt für die Zukunft; die Verarbeitung bis dahin bleibt rechtmäßig.

Sie sind weder gesetzlich noch vertraglich verpflichtet, uns Daten zu geben. Ohne Anmeldung (Apple oder Google) und ohne Mikrofon können wir den Dienst aber nicht erbringen. Alles andere, etwa Analyse, Mitteilungen, Interessen oder persönliche Themen im Gespräch, ist freiwillig.

## 9. Wo Ihre Daten liegen und wie lange

Ihre Kontodaten werden in Google Cloud Firestore in Frankfurt (Deutschland, EU) gespeichert. Auf unseren eigenen Servern liegt keine Datenbank mit Ihren Daten. Die einzigen personenbezogenen Daten, die dort ruhen, sind die technischen Protokolle aus Abschnitt 3.6, die sich innerhalb von 7 Tagen selbst löschen. Die Anfragen an Googles Gemini-Modell werden in der EU-Region von Google Cloud verarbeitet. Die Umwandlung Ihrer Sprache in Text in der neuen Version der App findet bei OpenRouter und ElevenLabs außerhalb der EU statt, ohne Aufbewahrung nach der Antwort (Abschnitt 4).

| Daten | Wie lange |
| --- | --- |
| Konto, Profil, Transkripte, Tutor-Gedächtnis, Wortschatz, Fortschritt | Solange Ihr Konto besteht; sofortige Löschung, wenn Sie das Konto löschen |
| Datenbank-Sicherungen (Point-in-time Recovery und tägliche Snapshots) | Bis zu 7 Tage; wir stellen gelöschte Konten nicht aus Sicherungen wieder her |
| Server-Protokolle (technische Ereignisse, Nutzer- und Sitzungskennungen, möglicherweise kurze Gesprächsausschnitte; keine IP-Adressen) | 7 Tage, auch nach einer Kontolöschung |
| Technische Löschmarkierung nach der Kontolöschung | 48 Stunden (die automatische Bereinigung kann bis zu einem weiteren Tag dauern) |
| Über das Web-Formular gesendete Löschanfrage (die Adresse, Ihre Notiz, der Zeitpunkt und ob wir sie bearbeitet haben) | 60 Tage, danach automatisch gelöscht (die automatische Bereinigung kann bis zu einem weiteren Tag dauern) |
| Über das Kontaktformular gesendete Nachricht (Name, falls angegeben, E-Mail-Adresse, Nachricht, Zeitpunkt) | 60 Tage, danach automatisch gelöscht (die automatische Bereinigung kann bis zu einem weiteren Tag dauern) |
| KI-Nutzungsdaten (interne Kostenkontrolle) | Solange Ihr Konto besteht; werden mit dem Konto gelöscht |
| Abonnementdaten | Solange Ihr Konto besteht; Ihr RevenueCat-Eintrag wird bei der Kontolöschung gelöscht |
| Push-Token Ihres Geräts (nur wenn Sie Mitteilungen erlauben) | Solange Ihr Konto besteht; wird mit dem Konto gelöscht |
| Anfragen an Gemini im Zwischenspeicher bei Google | Bis zu 24 Stunden |
| Anfragen an Gemini, die Googles Sicherheitsfilter als möglichen Missbrauch einstufen | Bis zu 90 Tage bei Google |
| Audio und erkannter Text bei OpenRouter und ElevenLabs | Keine Aufbewahrung nach der Antwort (Zero Data Retention), mit den in Abschnitt 4 genannten Ausnahmen |
| Technische Angaben zu jeder Anfrage bei OpenRouter (Zeitpunkt, IP-Adresse unseres Servers, Modell, Anbieter, Dauer; ohne Inhalt) | So lange, wie es vernünftigerweise nötig ist; OpenRouter nennt keine feste Frist |
| Ihre Bestätigung des Hinweises zur Sprachverarbeitung (Abschnitt 3.1) | Solange Ihr Konto besteht; wird mit dem Konto gelöscht |
| Unsere eigene Nutzungsstatistik (Abschnitt 7) | 90 Tage in BigQuery; Tagessummen ohne Kennung können länger bleiben |
| Daten aus Firebase Analytics in älteren Versionen (nur mit Ihrer Einwilligung) | 2 Monate bei Google |
| Absturzberichte | 90 Tage bei Google |
| Cookies des Meta Pixels _fbp und _fbc in Ihrem Browser (nur mit Ihrer Einwilligung) | Bis zu 90 Tage, oder bis Sie die Einwilligung widerrufen oder die Cookies löschen |
| Ihre Cookie-Entscheidung im lokalen Speicher Ihres Browsers | Bis Sie Ihre Browserdaten löschen |
| Daten, die Meta über das Pixel erhält | Nach Metas eigenen Regeln (Abschnitt 3.11) |

## 10. Konto löschen und Daten mitnehmen

### Konto löschen

Sie können Ihr Konto direkt in der App löschen: in der neuen Version der App unter **Profil → Datenschutz und Daten → Konto löschen**; in älteren Versionen öffnen Sie Ihr **Profil** und scrollen zum Bereich **Gefahrenzone** ganz unten.

Sie können die Löschung auch **ohne die App** verlangen, etwa wenn Sie sie bereits deinstalliert haben: Schreiben Sie an <thevaltorna@gmail.com> von der E-Mail-Adresse, die Ihr Konto nutzt. Die vollständige Anleitung und ein Formular stehen auf einer eigenen Seite: [Ihr Eduvia-Konto löschen](https://geteduvia.com/delete-account/de/). Wir schließen eine solche Anfrage innerhalb von 30 Tagen ab und bestätigen sie per E-Mail; gelöscht werden dieselben Daten wie bei der Löschung in der App.

Was dieses Formular speichert, und sonst nichts: die Adresse, die Sie eingeben, die Notiz, die Sie optional hinzufügen, den Zeitpunkt und ob wir die Anfrage bearbeitet haben, damit wir Ihnen antworten und das Konto finden können. **Unser Server speichert Ihre IP-Adresse dabei nicht.** Er hält sie nur im Arbeitsspeicher, um zu viele Anfragen von derselben Quelle abzuweisen. Ganz ohne IP-Adresse geht es technisch aber nicht: Der Load Balancer unseres Hosting-Anbieters verarbeitet IP-Adressen in seinen technischen Protokollen (Abschnitt 3.6), und GitHub Pages, wo diese Website liegt, protokolliert IP-Adressen nach seinen eigenen Regeln (Abschnitt 3.9). Das Formular verrät niemandem, ob zu einer Adresse ein Konto besteht, denn ein Löschformular, das diese Frage beantwortet, wäre ein Weg herauszufinden, wer Eduvia nutzt. Eine Anfrage wird höchstens 60 Tage aufbewahrt und danach gelöscht, ob sie bearbeitet wurde oder nicht. **Das Absenden des Formulars löscht für sich genommen nichts**: Wir bestätigen die Anfrage zuerst mit Ihnen, weil jede Person die Adresse einer anderen in ein öffentliches Formular eintragen kann.

Was passiert, in dieser Reihenfolge:

1. Zuerst wird Ihr Anmeldeeintrag gelöscht. Der Zugang zum Konto endet sofort.
2. Alle Ihre Daten werden aus der Datenbank gelöscht.
3. Wir beauftragen RevenueCat, Ihren dortigen Kundeneintrag zu löschen.

Schlägt ein Schritt fehl, zeigt die App einen Fehler und bittet Sie, es erneut zu versuchen. Eine teilweise Löschung wird nie als Erfolg angezeigt. Ihre Daten bei uns werden in jedem Fall zuerst gelöscht: Selbst wenn RevenueCat vorübergehend nicht erreichbar ist, sind Ihre Daten auf unserer Seite bereits weg, wenn Sie den Fehler sehen.

Ehrliche Details, die Sie kennen sollten:

- **Ihr Abonnement wird nicht automatisch gekündigt.** Kündigen Sie es separat in dem Store, in dem Sie es gekauft haben, sonst wird weiter abgebucht: unter iOS in Einstellungen → Ihr Name → Abonnements, unter Android in der Google-Play-App → Zahlungen und Abos → Abos.
- **Eine technische Markierung bleibt 48 Stunden** nach der Löschung bestehen. Sie enthält Ihre Nutzerkennung, Ihre RevenueCat-Kundenkennung und einen Vermerk, ob die Löschung bei RevenueCat noch abgeschlossen werden muss. Sie existiert, damit eine noch laufende Anfrage die Daten eines gelöschten Kontos nicht neu anlegen kann und damit ein neuer Versuch die Löschung bei RevenueCat abschließen kann. Nach 48 Stunden verliert sie ihre Wirkung.
- **Sicherungen leeren sich innerhalb von 7 Tagen.** Wenn Sie Ihr Konto löschen, verschwinden Ihre Daten sofort aus den Produktivsystemen. Kopien in technischen Sicherungen der Datenbank verschwinden automatisch innerhalb von 7 Tagen. Wir stellen gelöschte Konten nicht aus Sicherungen wieder her.
- **Protokollausschnitte verschwinden ebenfalls innerhalb von 7 Tagen** (Abschnitt 3.6).
- **Analyse- und Absturzdaten bei Google laufen aus.** Daten, die bereits an Firebase Analytics oder Firebase Crashlytics gesendet wurden, werden nicht einzeln gelöscht, sondern verschwinden mit Ablauf ihrer Aufbewahrungsfrist: Analysedaten nach 2 Monaten, Absturzberichte nach 90 Tagen (Abschnitt 7).

Nach der Löschung können Sie ein neues Konto anlegen; ein aktives Abonnement lässt sich über "Käufe wiederherstellen" zurückholen. Gelöschte Lerndaten können nicht wiederhergestellt werden.

### Daten exportieren

Sie können Ihre gespeicherten Daten direkt in der App herunterladen, aus Ihrem Profil (in der neuen Version der App unter Profil → Datenschutz und Daten). Die Datei wird auf Ihrem Telefon erzeugt; wo Sie sie speichern oder wohin Sie sie senden, entscheiden Sie, und diese Kopie liegt dann außerhalb unserer Kontrolle. Der Export ist eine JSON-Datei: eine strukturierte Kopie Ihrer gespeicherten Daten plus Ihr Anmeldeeintrag (E-Mail, Name, Profilbild, Anmeldeanbieter sowie Erstellungs- und letztes Anmeldedatum des Kontos).

Der Export enthält nicht, und die App weist Sie beim Export darauf hin:

- Audio: Es wird nie gespeichert, also gibt es nichts zu exportieren,
- Kopien, die unsere Auftragsverarbeiter gerade verarbeiten (Google; in der neuen Version der App auch OpenRouter und ElevenLabs, die nach der Antwort nichts aufbewahren),
- Nachrichten, die Sie über das Kontaktformular oder das Löschformular der Website gesendet haben: Sie sind nicht mit Ihrem Konto verknüpft, werden deshalb auch nicht mit dem Konto gelöscht und laufen nach 60 Tagen ab; für eine Kopie oder eine frühere Löschung schreiben Sie uns,
- Server-Protokolle,
- Kopien Ihres Push-Tokens bei Apple oder Google (das bei uns gespeicherte Token ist im Export enthalten),
- Kopien bei RevenueCat,
- die von uns erzeugte interne Kundenkennung für RevenueCat,
- interne Betriebsdaten über Nutzung und Kosten.

Die letzten beiden Punkte sind weiterhin Ihre personenbezogenen Daten. Wenn Sie sie haben möchten, schreiben Sie uns, und wir senden sie Ihnen zu: Ihr Auskunftsrecht nach Art. 15 DSGVO umfasst sie, auch wenn sie nicht Teil der Exportdatei in der App sind.

## 11. Ihre Rechte

**Ihr Widerspruchsrecht (Art. 21 DSGVO).** Soweit wir Ihre Daten auf Grundlage berechtigter Interessen verarbeiten (Art. 6 Abs. 1 lit. f DSGVO: Absturzberichte, Server-Protokolle, interne Nutzungsdaten, Auswertung der Nutzung und einzelner Gespräche), können Sie dem jederzeit aus Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben. Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen. Absturzberichte schalten Sie im Profil unter Datenschutz selbst ab; für alles andere genügt eine E-Mail an <thevaltorna@gmail.com>.

- **Auskunft**: Nutzen Sie den Export in der App oder schreiben Sie uns.
- **Berichtigung**: Profil und Einstellungen ändern Sie in der App; für alles andere schreiben Sie uns.
- **Löschung**: Ihr Konto löschen Sie in der App (Abschnitt 10). Einzelne Gespräche oder Gedächtniseinträge löschen wir auf Ihre Anfrage per E-Mail.
- **Datenübertragbarkeit**: Der Export in der App liefert eine maschinenlesbare JSON-Kopie.
- **Einschränkung der Verarbeitung**: Schreiben Sie uns.
- **Widerspruch**: siehe den Absatz zu Beginn dieses Abschnitts.
- **Widerruf der Einwilligung**: Analyse über den Schalter in Ihrem Profil; das Meta Pixel über den Link „Cookies“ unten auf jeder Seite dieser Website; bei sensiblen Themen, indem Sie sie nicht weiter ansprechen und uns um die Löschung der betreffenden Gespräche bitten oder Ihr Konto löschen. Ein Widerruf wirkt für die Zukunft.
- **Beschwerde**: Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere in dem Land, in dem Sie leben. Die für uns zuständige Behörde ist Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart, <https://www.baden-wuerttemberg.datenschutz.de>.

Wir antworten innerhalb eines Monats. Kontakt: <thevaltorna@gmail.com>.

## 12. Automatisierte Verarbeitung und KI-Transparenz

Sie sprechen mit einem System künstlicher Intelligenz (Transparenz nach Art. 50 der KI-Verordnung (EU) 2024/1689). Thorsten ist Software, kein Mensch, und die App stellt ihn auch so dar.

Die App nutzt KI, um Ihre Sprache zu erkennen, Sie zu korrigieren, Sitzungen auszuwerten und Ihr CEFR-Niveau einzuschätzen. Diese Einschätzungen sind ungefähre Lernhilfen. Keine Entscheidung mit rechtlicher oder ähnlich erheblicher Wirkung wird automatisiert über Sie getroffen (Art. 22 DSGVO): Ihre Einschätzungen werden nie an Prüfungsanbieter übermittelt, haben keine Wirkung auf offizielle Ergebnisse, und Sie können sie jederzeit ignorieren oder wiederholen.

## 13. Sicherheit

- Der gesamte Datenverkehr zwischen der App und unseren Servern ist verschlüsselt (TLS).
- Auch die Verbindung von unserem Server zu OpenRouter ist verschlüsselt (TLS). Unser Server legt in jeder Anfrage fest, dass nur ElevenLabs und nur ein Endpunkt ohne Datenspeicherung sie bearbeiten darf; kann OpenRouter das nicht erfüllen, lehnt es die Anfrage nach eigenen Angaben ab, statt sie anderswohin zu leiten.
- Die App hat keinen direkten Zugriff auf die Datenbank. Die Datenbank weist alle Client-Anfragen ab; alles läuft über unsere API, und jede Anfrage wird gegen Ihr Firebase-Anmelde-Token geprüft.
- Der Datenzugriff ist je Nutzer isoliert.
- Unsere Server laufen in ISO-27001-zertifizierten Hetzner-Rechenzentren in Deutschland und Finnland; die Datenbank läuft in Googles Region Frankfurt.
- Der Zugriff auf Produktivsysteme ist beschränkt.
- Server-Protokolle werden knapp gehalten und löschen sich nach 7 Tagen selbst.

### Wer Ihre Gespräche sieht

Wir werten aus, wie die App genutzt wird, und, wo nötig, auch einzelne Gespräche, um Eduvia zu verbessern und zu verstehen, warum Menschen ihr Abonnement beenden; Rechtsgrundlage ist unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO), und Sie können dem widersprechen, indem Sie uns schreiben. Kein Mensch liest Ihre Gespräche routinemäßig. Einsicht in Transkripte hat nur der Verantwortliche selbst, also eine einzige Person, und nur, wenn es dafür nötig ist oder um eine Supportanfrage von Ihnen zu bearbeiten, einen Fehler zu untersuchen oder die Qualität des Tutors zu prüfen. Ein Gespräch wird dabei in der Regel über seine Sitzungskennung aufgerufen; wo nötig, finden wir ein Konto über seine E-Mail-Adresse. Wir geben niemandem sonst Einsicht in Ihre Gespräche; zu den Prüfungen unserer Dienstleister bei Missbrauchsverdacht siehe Abschnitt 4.

Für die Entwicklung der App nutzen wir Entwicklungswerkzeuge, darunter KI-Programmierassistenten. Sie erhalten den Quellcode der App, aber keine Inhalte Ihrer Gespräche und keine Server-Protokolle mit personenbezogenen Daten; zur Fehleranalyse erhalten sie höchstens anonymisierte Auszüge ohne Kennungen.

## 14. Datenpannen

Wenn eine Verletzung des Schutzes personenbezogener Daten voraussichtlich ein Risiko für Ihre Rechte und Freiheiten mit sich bringt, melden wir sie der Aufsichtsbehörde innerhalb von 72 Stunden, nachdem wir davon erfahren haben. Ist das Risiko für Sie hoch, informieren wir auch Sie direkt und unverzüglich: per E-Mail an Ihre Kontoadresse oder mit einem deutlichen Hinweis in der App.

## 15. Sprachfassungen

Diese Erklärung liegt in englischer und deutscher Sprache vor. Beide Fassungen informieren über dasselbe. Die App-Oberfläche gibt es in zehn Sprachen; diese Erklärung gibt es auf Englisch und Deutsch.

## 16. Änderungen dieser Erklärung

Wir können diese Erklärung aktualisieren. Über wesentliche Änderungen, zum Beispiel eine neue Datenkategorie oder eine neue Rechtsgrundlage, informieren wir Sie vorab in der App, damit Sie die Änderungen prüfen können, bevor sie wirksam werden; sind Sie nicht einverstanden, können Sie Ihre Daten exportieren und Ihr Konto löschen. Bei kleineren Änderungen, etwa Klarstellungen und redaktionellen Korrekturen, veröffentlichen wir die aktualisierte Fassung mit neuem Gültigkeitsdatum.

## 17. Kontakt

Oleh Herasymenko
Röntgenstraße 5
88048 Friedrichshafen
Deutschland
E-Mail: <thevaltorna@gmail.com>
Website: <https://geteduvia.com>

## 18. Änderungsprotokoll

**Version 1.7 (2026-12-29)**: Neue Version der App: Firebase Analytics entfällt dort. An seine Stelle tritt eine eigene Statistik in Google Cloud BigQuery in Frankfurt: grundlegende Schritte auf Grundlage unseres berechtigten Interesses mit einem Schalter zum Widerspruch, Bedienung der App nur mit Ihrer Einwilligung (Abschnitte 5, 7 und 8). Neu beschrieben sind außerdem der Vergleich zweier Versionen eines Bildschirms (Abschnitt 7) und dass wir Ihre Angaben aus einem noch nicht beendeten Onboarding speichern, damit Sie dort weitermachen können (Abschnitt 3.1).

**Version 1.6 (2026-12-23)**: Unsere eigene Grammatikprüfung läuft jetzt auf zwei Hetzner-Servern, einem in Helsinki (Finnland) und einem in Deutschland, statt nur in Helsinki (Abschnitt 4). An der Verarbeitung ändert sich nichts: Sie speichert und protokolliert Ihre Sätze weiterhin nicht.

**Version 1.5 (2026-12-19)**: Neue Version der App. Ihre Sprache wird dort während des Gesprächs durch die Spracherkennung von ElevenLabs in Text umgewandelt, die wir über OpenRouter nutzen (beide USA); Googles Gemini-Modell erhält dann den erkannten Text statt des Audios und erhält Audio nur noch, wenn diese Umwandlung für eine Äußerung fehlschlägt, solange Sie den Hinweis zur Sprachverarbeitung nicht bestätigt haben, und in der Übung zu den Redemitteln. In älteren Versionen der App ändert sich nichts: Dort geht Audio weiter an Gemini in der EU. OpenRouter ist ein neuer Auftragsverarbeiter mit Übermittlung in die USA (Standardvertragsklauseln), ElevenLabs sein Unterauftragsverarbeiter; beide bewahren weder Audio noch Text nach der Antwort auf und verwenden sie nicht für Training (Abschnitte 4, 5, 8, 9 und 13). Neu beschrieben sind außerdem: der Hinweis zur Sprachverarbeitung vor dem ersten Sprechen und Ihre gespeicherte Bestätigung (Abschnitte 3.1 und 9), die Übungsdaten der neuen Version der App und die App-Version je Sitzung (Abschnitt 3.3) sowie die Hilfen im Gespräch und die gesprochene Antwort in der Übung zu den Redemitteln, die an Gemini gehen (Abschnitt 4). Abschnitt 2 nennt jetzt die Funktionen der neuen Version der App, Abschnitt 3.1 ihre Gesprächseinstellungen. Nach einer Prüfung der Erklärung gegen den Code des Servers und beider Apps sind außerdem genauer beschrieben oder berichtigt: die temporäre Datei mit Ihrer gesprochenen Antwort in der Übung zu den Redemitteln (Abschnitte 3.7 und 4), was ein Antwortvorschlag an Gemini sendet (Abschnitt 4), das Tutor-Gedächtnis auch aus dem Einstufungsgespräch und abgelehnte Themen (Abschnitte 3.2 und 4), weitere gespeicherte Einstellungen, Sitzungs- und Abonnementangaben (Abschnitte 3.1, 3.3 und 3.4), was auf Ihrem Telefon gespeichert wird (Abschnitt 3.7), was ein Absturzbericht enthält (Abschnitte 5 und 7), RevenueCat vor der Anmeldung, "Mit Apple anmelden" unter Android und das Bewertungsfenster von Google Play (Abschnitt 5), die Erinnerung vor dem Ende eines Probezeitraums (Abschnitt 6), dass unsere Server-Protokolle keine IP-Adressen enthalten (Abschnitte 5 und 9), der Weg zur Kontolöschung und zum Export in der neuen Version und dass Formularnachrichten nicht Teil des Exports sind (Abschnitt 10). Neu ab dieser Version: Wenn Sie Mitteilungen erlauben, speichert unser Server das Push-Token Ihres Geräts, um Ihnen Push-Mitteilungen über Apple (APNs) oder Google (Firebase Cloud Messaging) senden zu können; die bisherige Aussage, es gebe keine Push-Token, entfällt (Abschnitte 3.4, 5, 6 und 9). Die Aussage, die App enthalte keine Prüfungssimulationen, ist ersetzt: Einige Übungen trainieren im Prüfungsformat und sind keine offizielle Prüfung (Abschnitte 2 und 3.1). Abschnitt 13 sagt jetzt ausdrücklich, dass wir die Nutzung der App und, wo nötig, einzelne Gespräche auswerten, um Eduvia zu verbessern und zu verstehen, warum Menschen ihr Abonnement beenden, auf Grundlage unseres berechtigten Interesses (Abschnitt 8). Nach einer weiteren unabhängigen Prüfung sind außerdem klarer gefasst: was außerhalb der EU verarbeitet wird (Das Wichtigste in Kürze); dass wir Daten an Behörden nur auf gesetzliche oder gerichtliche Verpflichtung herausgeben (Abschnitt 5); dass wir einzelne Gespräche und Gedächtniseinträge auf Ihre Anfrage löschen (Abschnitte 3.2, 3.5 und 11); wofür wir sensible Informationen verarbeiten und dass Sie die Einwilligung dafür bei der Anmeldung mit Ihrer Zustimmung zu dieser Erklärung erteilen (Abschnitte 3.5 und 8); Ihr Widerspruchsrecht als eigener Absatz (Abschnitt 11); E-Mail-Verkehr mit uns (Abschnitte 3.10 und 5); dass das Push-Token nach einem Widerruf der Erlaubnis bis zur Kontolöschung gespeichert bleibt (Abschnitt 6); die rechtliche Einordnung der Absturzberichte (Abschnitt 7); dass die Angabe von Daten freiwillig ist (Abschnitt 8); und welche lokalen Daten beim Abmelden gelöscht werden (Abschnitt 3.7). Die Ankündigung eines eigenen Einwilligungsschritts für sensible Themen mit dem App-Update 1.0.3 ist entfernt: Abschnitt 3.5 beschreibt, wie es ohne einen solchen Schritt funktioniert. Keine Rechtsgrundlage hat sich geändert.

**Version 1.4 (2026-10-16)**: Die Website geteduvia.com fragt jetzt in einem Cookie-Banner nach Ihrer Einwilligung und nutzt, nur wenn Sie zustimmen, das Meta Pixel, um unsere Werbung auf Facebook und Instagram zu messen. Meta ist dafür ein neuer Empfänger und gemeinsam mit uns verantwortlich (Abschnitte 3.9, 3.11, 5, 8 und 9). Auf den Seiten mit einem Formular wird das Pixel nie geladen, und in der App wird es nicht eingesetzt. Für Daten, die in der App verarbeitet werden, ändert sich nichts.

**Version 1.3 (2026-10-13)**: Die Auswertung nutzt zusätzlich unsere eigene Grammatikprüfung. Sie prüft den Text Ihrer deutschen Äußerungen während des Gesprächs auf einem Hetzner-Server in Helsinki (Finnland, EU), speichert dort nichts, und ihre Hinweise werden mit Ihrem Transkript gespeichert (Abschnitte 3.3, 4 und 5). Kein neuer Empfänger: Hetzner war bereits unser Auftragsverarbeiter. Keine Rechtsgrundlage hat sich geändert.

**Version 1.2 (2026-10-03)**: Aktualisierung nach unserer Datenschutz-Folgenabschätzung. Googles Gemini-Modell läuft seit dem 22. September 2026 in der EU-Region; die Aussagen über eine mögliche Verarbeitung außerhalb der EU sind entfernt. Die Erklärung beschreibt nun genau, was Google mit Anfragen tut (Zwischenspeicher bis 24 Stunden, Missbrauchsprotokoll bis 90 Tage nur bei Treffer der Sicherheitsfilter, nie Training), statt zu sagen, Google speichere nichts. Neu beschrieben sind außerdem: die Zusammenfassung älterer Gesprächsrunden durch einen eigenen Gemini-Aufruf, die gespeicherte Entscheidung, ob wir Sie um eine Store-Bewertung bitten dürfen, wer Ihre Gespräche einsehen kann, die Website bei GitHub Pages, die IP-Adressen beim Löschformular, das Auslaufen von Analyse- und Absturzdaten nach einer Kontolöschung und der Einwilligungsschritt für sensible Themen, den das App-Update 1.0.3 einführt. Diese Verarbeitungen bestanden bereits; sie sind jetzt vollständig beschrieben. Keine Rechtsgrundlage hat sich geändert. Neu hinzugekommen ist das Kontaktformular auf geteduvia.com/contact, der zweite Kontaktweg des Impressums neben der E-Mail (Abschnitt 3.10).

**Version 1.1 (2026-09-10)**: Android-Release. Die Erklärung beschreibt nun beide Plattformen: Google ist als Empfänger der Zahlungsdaten für Käufe bei Google Play benannt, die RevenueCat-Zeile nennt, was das SDK auf welcher Plattform sendet, die Sprachaktivitätserkennung nennt die jeweils genutzte Bibliothek, Mitteilungen und Berechtigungswege sind für beide Plattformen beschrieben, und der Abschnitt zu Werbekennungen hält fest, dass die Android-App sie entfernt. Es werden keine neuen Datenkategorien erhoben, und keine Rechtsgrundlage hat sich geändert.

**Version 1.0 (2026-08-26)**: Erstveröffentlichung.

© 2026 Oleh Herasymenko. Alle Rechte vorbehalten.
