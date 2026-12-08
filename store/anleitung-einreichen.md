# Chrome Web Store: E-Rechnung Viewer eintragen (Klick-Anleitung, 09.12.2026)

Dashboard: https://chrome.google.com/webstore/devconsole (Publisher c9c34451-…). Vorher im Konto unter **Konto → Name des Publishers** „looksgoods.de“ eintragen.

## 1. Paket hochladen
**Artikel → Neuer Artikel** und dann diese Datei wählen:
`C:\Projects\e-rechnung-viewer-extension\dist\e-rechnung-viewer-0.1.0.zip`
Name, Kurzbeschreibung und Version übernimmt der Store aus dem Paket.

## 2. Reiter „Store-Eintrag“
**Beschreibung** (alles zwischen den Linien kopieren):
---
Eine E-Rechnung bekommen und nur XML-Code gesehen? Mit dem E-Rechnung Viewer ziehen Sie die Datei ins Fenster und sehen die Rechnung wie auf Papier: Verkäufer, Käufer, Positionen, Steuer, Zahlbetrag, IBAN.

Liest:
• XRechnung in UBL- und CII-Syntax (.xml)
• ZUGFeRD 2.x und Factur-X (.pdf mit eingebettetem XML)

Prüft:
• Pflichtangaben nach § 14 UStG und EN 16931 (Rechnungsnummer, Datum, Anschriften, USt-IdNr., Leistungsdatum, Leitweg-ID bei XRechnung)
• Rechenwerk: Positionssumme, Netto, Steuer je Satz, Brutto, Zahlbetrag
• IBAN-Prüfziffer
• Profile MINIMUM und BASIC WL, die nicht als E-Rechnung gelten

Dazu: Anhänge aus der E-Rechnung speichern, Rechnung drucken oder als PDF ablegen.

Datenschutz: Die Datei wird nur in Ihrem Browser gelesen. Die Erweiterung hat keinen Server, sendet nichts und zählt nichts.

Lokale .xml-Dateien automatisch anzeigen: in chrome://extensions bei der Erweiterung „Zugriff auf Datei-URLs zulassen“ einschalten.

Die Prüfung ist eine Plausibilitätsprüfung, kein Ersatz für den KoSIT-Validator oder die Steuerberatung.
Von looksgoods.de, Looks Einkaufs & Verwaltungs GmbH. Der Parser ist Open Source (MIT).
---
- **Kategorie:** Produktivität → Tools
- **Sprache:** Deutsch
- **Store-Symbol (128 × 128):** `C:\Projects\e-rechnung-viewer-extension\icons\icon128.png` (nicht icon512.png, der Store will 128 × 128)
- **Screenshots (1280 × 800),** in dieser Reihenfolge:
  1. `store\screenshots\1-xrechnung-lesbar.png`
  2. `store\screenshots\2-zugferd-pdf-geprueft.png`
  3. `store\screenshots\3-fehler-erkannt.png`
- Kleine Werbekachel / Marquee: leer lassen (optional).
- **Offizielle URL / Website:** `https://looksgoods.de/e-rechnung-viewer/`
- **Support-URL:** `https://looksgoods.de/#kontakt`

## 3. Reiter „Datenschutz“
- **Einziger Zweck:**
  `E-Rechnungen (XRechnung, ZUGFeRD, Factur-X) lokal im Browser lesbar anzeigen und auf Pflichtangaben und Rechenfehler prüfen.`
- **Begründung für „storage“:**
  `Öffnet der Nutzer eine XML-Datei von seinem Rechner, legt die Erweiterung sie kurz in chrome.storage.session ab, um sie an die eigene Anzeigeseite zu übergeben. Der Eintrag wird sofort danach gelöscht. Es werden keine Daten dauerhaft gespeichert.`
- **Begründung für die Host-Berechtigung (Content Script auf file:///\*):**
  `Das Content Script läuft nur auf lokal geöffneten .xml-Dateien (file:///…*.xml). Es prüft, ob die Datei eine E-Rechnung ist, und öffnet sie dann in der Anzeigeseite der Erweiterung. Auf Webseiten greift die Erweiterung nicht zu.`
- **Remote-Code:** „Nein, ich verwende keinen Remote-Code.“
- **Datennutzung:** Kein Häkchen bei den Datenarten (es wird nichts erhoben). Die drei Bestätigungen unten anhaken (kein Verkauf, keine zweckfremde Nutzung, keine Kreditwürdigkeit).
- **URL der Datenschutzerklärung:** `https://looksgoods.de/datenschutz/#browser-erweiterung`

## 4. Reiter „Vertrieb“
- Zahlung: kostenlos
- Sichtbarkeit: Öffentlich
- Regionen: alle

## 5. Einreichen
„Zur Überprüfung einreichen“ erst nach Karstens Ja. Die Prüfung dauert meist ein paar Tage, Ergebnis per Mail an looks@looksgoods.de.
