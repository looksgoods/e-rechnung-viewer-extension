// Läuft nur auf lokal geöffneten .xml-Dateien (file://; „Zugriff auf Datei-URLs zulassen“ muss eingeschaltet sein).
// Ist die Datei eine XRechnung/ZUGFeRD-XML, wird sie im Viewer angezeigt. Nichts verlässt den Rechner.
(function () {
  var namen = ['CrossIndustryInvoice', 'Invoice', 'CreditNote'], wurzel = null;
  for (var i = 0; i < namen.length && !wurzel; i++) wurzel = document.getElementsByTagNameNS('*', namen[i])[0] || null;
  if (!wurzel) return;
  var xml = new XMLSerializer().serializeToString(wurzel);
  var name = decodeURIComponent(location.pathname.split('/').pop() || 'rechnung.xml');
  chrome.runtime.sendMessage({ typ: 'rechnung', xml: xml, name: name });
})();
