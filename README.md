# E-Rechnung Viewer (Chrome-Erweiterung)

XRechnung (UBL/CII) und ZUGFeRD-/Factur-X-PDF lesbar anzeigen und prüfen. Manifest V3, keine Netzwerkzugriffe.
Parser: `lib/xrechnung-reader.js` = Kopie aus `C:\Projects\xrechnung-reader\src\` (bei Änderungen neu kopieren).

Testen: `chrome://extensions` → Entwicklermodus → „Entpackte Erweiterung laden“ → diesen Ordner wählen.
Paket bauen: Ordner ohne `dist/`, `store/`, `*.md` zippen → `dist/e-rechnung-viewer-<version>.zip`.
Store-Texte und Nachfrage-Test: `store/listing.md`.
