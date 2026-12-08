# Chrome Web Store – Eintrag E-Rechnung Viewer (Entwurf 03.12.2026)

Status: gebaut, lokal getestet (UBL, CII, ZUGFeRD-PDF). **Nicht eingereicht.** Entwicklerkonto (5 $) legt Karsten an; Einreichen nur nach Karstens Ja im Chat „Phase 1 SEO: looksgoods.de“.
Paket: `dist/e-rechnung-viewer-0.1.0.zip` · Store-Icon: `store/icon512.png` (128er im Paket).

## Nachfrage-Test (03.12.2026)
- Suchvolumen DE (Google Ads über DataForSEO, Monatsschnitt 12 Mon.): xrechnung viewer 480, e-rechnung viewer 320, zugferd viewer 210, e-rechnung öffnen 170, xrechnung öffnen 110, xrechnung lesen 90, xrechnung anzeigen 50, zugferd öffnen 40 → zusammen ~1.470/Monat; Oktober 2026 jeweils etwa doppelt so hoch wie vor einem Jahr (Vorlauf Pflicht 2027).
- Konkurrenz im Web Store: „XRechnung Viewer“ (erechnung-digital.de, nur XRechnung-XML), „E-invoice Parser Pro“ (mehrere Länder). Nutzerzahlen nicht abrufbar (Store blockt automatischen Abruf) → Karsten kann sie im eigenen Chrome nachsehen.
- Unterschied unserer Erweiterung: ZUGFeRD-/Factur-X-**PDF** wird gelesen, Pflichtangaben- und Summenprüfung, Anhänge speichern, Drucken, Open-Source-Parser.

## Felder
- **Name:** E-Rechnung Viewer: XRechnung & ZUGFeRD öffnen
- **Kategorie:** Tools (Produktivität)
- **Sprache:** Deutsch
- **Kurzbeschreibung (132 Z.):** XRechnung und ZUGFeRD lesbar anzeigen und Pflichtangaben prüfen. Alles lokal im Browser, keine Datei wird hochgeladen.
- **Beschreibung:**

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

- **Website:** https://looksgoods.de/e-rechnung-viewer/
- **Support:** Kontaktformular https://looksgoods.de/ (oder E-Mail-Adresse nach Karstens Wahl)
- **Screenshots (1280×800):** `store/screenshots/` (09.12.2026, Testkorpus p01, p08, n01). Klick-Anleitung: `store/anleitung-einreichen.md`.

## Datenschutz-Angaben im Store
- Einziger Zweck: E-Rechnungen lokal lesbar anzeigen und prüfen.
- Berechtigung `storage`: übergibt eine lokal geöffnete XML-Datei kurz (Sitzungsspeicher) an die Viewer-Seite, wird sofort gelöscht.
- Content Script auf `file:///*.xml`: erkennt, ob eine lokal geöffnete XML-Datei eine Rechnung ist. Keine Webseiten-Zugriffe.
- Kein Remote-Code, keine Erhebung von Nutzerdaten → alle Häkchen „werden nicht erhoben“.
- Datenschutzerklärung-URL: https://looksgoods.de/datenschutz/#browser-erweiterung (live seit 09.12.2026, Abschnitt 7).

### Entwurf Abschnitt Datenschutzerklärung
**Browser-Erweiterung „E-Rechnung Viewer“.** Die Erweiterung liest Rechnungsdateien ausschließlich lokal in Ihrem Browser. Sie überträgt keine Dateien, Inhalte oder Nutzungsdaten an uns oder Dritte und setzt keine Cookies. Sie speichert eine lokal geöffnete XML-Datei nur kurz im Sitzungsspeicher des Browsers, um sie in der Anzeigeseite zu öffnen, und löscht sie danach. Ein Klick auf einen Link zu looksgoods.de öffnet unsere Website; dort gilt diese Datenschutzerklärung.
