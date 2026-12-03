/* E-Rechnung Viewer – Darstellung, gemeinsam für Chrome-Erweiterung und VS-Code-Erweiterung. Parser: xrechnung-reader.js. Keine Netzwerkzugriffe.
   Host-Anpassung: window.ERHost = { speichern(anhang) } vor diesem Skript setzen; Aufruf von außen: window.ERViewer.anzeigen(xmlOderBytes, name). */
(function () {
  'use strict';
  var XR = window.XRechnungReader;
  var $ = function (i) { return document.getElementById(i); };
  var aus = $('er-ausgabe'), meld = $('er-meldung');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function datum(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? m[3] + '.' + m[2] + '.' + m[1] : (s || ''); }
  function geld(n, cur) { if (n == null) return '–'; try { return new Intl.NumberFormat('de-DE', { style: 'currency', currency: cur || 'EUR' }).format(n); } catch (e) { return n.toFixed(2) + ' ' + (cur || ''); } }
  function menge(n) { return n == null ? '' : n.toLocaleString('de-DE', { maximumFractionDigits: 4 }); }

  var ART = { '380': 'Rechnung', '381': 'Gutschrift', '384': 'Korrekturrechnung', '326': 'Teilrechnung', '389': 'Gutschrift (Selbstfakturierung)', '386': 'Vorauszahlungsrechnung', '875': 'Abschlagsrechnung (Bau)', '876': 'Teilschlussrechnung (Bau)', '877': 'Schlussrechnung (Bau)' };
  var EINHEIT = { C62: 'Stk', H87: 'Stk', XPP: 'Stk', EA: 'Stk', KGM: 'kg', GRM: 'g', LTR: 'l', MLT: 'ml', MTR: 'm', MTK: 'm²', MTQ: 'm³', HUR: 'Std.', MIN: 'Min.', DAY: 'Tag', WEE: 'Woche', MON: 'Monat', ANN: 'Jahr', LS: 'pauschal', SET: 'Set', XBX: 'Karton', XCT: 'Karton', XCR: 'Kiste', XPK: 'Packung', XBO: 'Flasche', KMT: 'km', TNE: 't', KWH: 'kWh', P1: '%' };
  var STEUER = { S: 'Normalsatz', Z: 'Nullsatz', E: 'steuerbefreit', AE: 'Steuerschuldnerschaft des Leistungsempfängers', K: 'innergemeinschaftliche Lieferung', G: 'Ausfuhrlieferung', O: 'nicht steuerbar', L: 'Kanarische Inseln', M: 'Ceuta/Melilla' };
  var ZAHLART = { '1': 'nicht festgelegt', '10': 'bar', '20': 'Scheck', '30': 'Überweisung', '31': 'Überweisung', '42': 'Zahlung auf Bankkonto', '48': 'Bankkarte', '49': 'Lastschrift', '54': 'Kreditkarte', '55': 'Debitkarte', '57': 'Dauerauftrag', '58': 'SEPA-Überweisung', '59': 'SEPA-Lastschrift', '68': 'Online-Zahlung', '97': 'Verrechnung' };
  var FEHLER = {
    INVALID_XML: 'Die Datei ist kein gültiges XML.',
    UNKNOWN_FORMAT: 'Unbekanntes Format. Erwartet wird eine XRechnung, ZUGFeRD- oder Factur-X-Rechnung.',
    ZUGFERD_1: 'Das ist ZUGFeRD 1.0. Dieses Format gilt seit 2025 nicht mehr als E-Rechnung und wird hier nicht dargestellt.',
    NO_EMBEDDED_XML: 'Im PDF steckt keine E-Rechnung (kein eingebettetes ZUGFeRD- oder Factur-X-XML). Es ist eine normale PDF-Rechnung, die seit 2025 nicht als E-Rechnung gilt.'
  };

  function partei(t, x) {
    if (!x) return '<div class="partei"><small>' + t + '</small>nicht angegeben</div>';
    var z = [esc(x.name)];
    if (x.tradingName && x.tradingName !== x.name) z.push(esc(x.tradingName));
    if (x.street) z.push(esc(x.street));
    if (x.postcode || x.city) z.push(esc((x.country && x.country !== 'DE' ? x.country + '-' : '') + x.postcode + ' ' + x.city));
    if (x.vatId) z.push('USt-IdNr.: ' + esc(x.vatId));
    if (x.taxNumber) z.push('Steuernr.: ' + esc(x.taxNumber));
    if (x.legalRegistrationId) z.push('Register: ' + esc(x.legalRegistrationId));
    var k = [x.contactName, x.contactPhone, x.contactEmail].filter(Boolean).map(esc).join(' · '); if (k) z.push(k);
    if (x.electronicAddress) z.push('E-Adresse: ' + esc(x.electronicAddress));
    return '<div class="partei"><small>' + t + '</small>' + z.join('<br>') + '</div>';
  }

  function zeige(e, dateiname) {
    var cur = e.currency, s = e.totals, h = '';
    var pr = XR.check(e, { lang: 'de' }), anz = { ok: 0, warning: 0, error: 0 };
    pr.forEach(function (x) { anz[x.level]++; });
    h += '<div class="rg"><div class="kopf"><div><h3>' + esc(ART[e.typeCode] || 'Rechnung') + ' ' + esc(e.number) + '</h3><span class="klein">' + esc(dateiname) + ' · ' + esc(e.syntax === 'CII' ? 'UN/CEFACT CII' : 'UBL') + '</span></div><dl>';
    h += '<dt>Datum</dt><dd>' + esc(datum(e.issueDate)) + '</dd>';
    if (e.deliveryDate) h += '<dt>Leistungsdatum</dt><dd>' + esc(datum(e.deliveryDate)) + '</dd>';
    if (e.period.start) h += '<dt>Zeitraum</dt><dd>' + esc(datum(e.period.start)) + ' – ' + esc(datum(e.period.end)) + '</dd>';
    if (e.dueDate) h += '<dt>Fällig</dt><dd>' + esc(datum(e.dueDate)) + '</dd>';
    if (e.buyerReference) h += '<dt>Käuferreferenz</dt><dd>' + esc(e.buyerReference) + '</dd>';
    if (e.orderReference) h += '<dt>Bestellung</dt><dd>' + esc(e.orderReference) + '</dd>';
    if (e.contractReference) h += '<dt>Vertrag</dt><dd>' + esc(e.contractReference) + '</dd>';
    h += '</dl></div><div class="parteien">' + partei('Verkäufer', e.seller) + partei('Käufer', e.buyer) + '</div>';
    h += '<div class="tabwrap"><table><tr><th>Pos.</th><th>Bezeichnung</th><th class="z">Menge</th><th class="z">Einzelpreis</th><th class="z">USt</th><th class="z">Netto</th></tr>';
    e.lines.forEach(function (l) {
      h += '<tr><td>' + esc(l.id) + '</td><td>' + esc(l.name) + (l.itemId ? ' <span class="klein">(' + esc(l.itemId) + ')</span>' : '') + (l.description ? '<br><span class="klein">' + esc(l.description) + '</span>' : '') +
        '</td><td class="z">' + menge(l.quantity) + ' ' + esc(EINHEIT[l.unit] || l.unit || '') + '</td><td class="z">' + geld(l.price, cur) + (l.priceBaseQuantity && l.priceBaseQuantity !== 1 ? ' / ' + menge(l.priceBaseQuantity) : '') +
        '</td><td class="z">' + (l.taxRate != null ? menge(l.taxRate) + ' %' : esc(l.taxCategory)) + '</td><td class="z">' + geld(l.net, cur) + '</td></tr>';
    });
    h += '</table></div><table class="summen">';
    h += '<tr><td>Summe Positionen</td><td class="z">' + geld(s.lines, cur) + '</td></tr>';
    e.allowancesCharges.forEach(function (z) { h += '<tr><td>' + (z.charge ? 'Zuschlag' : 'Nachlass') + (z.reason ? ': ' + esc(z.reason) : '') + '</td><td class="z">' + (z.charge ? '' : '−') + geld(z.amount, cur) + '</td></tr>'; });
    h += '<tr><td>Nettobetrag</td><td class="z">' + geld(s.net, cur) + '</td></tr>';
    e.taxes.forEach(function (t) { h += '<tr><td>USt ' + (t.rate != null ? menge(t.rate) + ' %' : '') + (t.category && t.category !== 'S' ? ' (' + esc(STEUER[t.category] || t.category) + ')' : '') + ' auf ' + geld(t.base, cur) + (t.exemptionReason ? '<br><span class="klein">' + esc(t.exemptionReason) + '</span>' : '') + '</td><td class="z">' + geld(t.amount, cur) + '</td></tr>'; });
    h += '<tr><td>Bruttobetrag</td><td class="z">' + geld(s.gross, cur) + '</td></tr>';
    if (s.prepaid) h += '<tr><td>Bereits bezahlt</td><td class="z">−' + geld(s.prepaid, cur) + '</td></tr>';
    h += '<tr class="end"><td>Zahlbetrag</td><td class="z">' + geld(s.due, cur) + '</td></tr></table>';
    var zl = e.payment.filter(function (z) { return z.iban || z.code; });
    if (zl.length || e.paymentTerms) h += '<p><b>Zahlung:</b> ' + zl.map(function (z) { return esc(ZAHLART[z.code] || ('Code ' + z.code)) + (z.iban ? ', IBAN ' + esc(z.iban) : '') + (z.bic ? ', BIC ' + esc(z.bic) : '') + (z.accountName ? ', ' + esc(z.accountName) : ''); }).join('; ') + (e.paymentTerms ? '<br>' + esc(e.paymentTerms) : '') + '</p>';
    if (e.notes.length) h += '<p><b>Hinweise:</b><br>' + e.notes.map(esc).join('<br>') + '</p>';
    if (e.attachments.length) h += '<p class="anh"><b>Anhänge in der E-Rechnung:</b><br>' + e.attachments.map(function (a, i) { return '<a href="#" data-anhang="' + i + '">' + esc(a.filename) + '</a>' + (a.description ? ' <span class="klein">' + esc(a.description) + '</span>' : ''); }).join('<br>') + '</p>';
    h += '</div><div class="nicht-drucken"><h2>Prüfergebnis</h2><div class="bilanz"><span style="background:#eef6f0;color:#1f5b45">' + anz.ok + ' in Ordnung</span><span style="background:#fdf5e6;color:#9a6a12">' + anz.warning + ' Hinweise</span><span style="background:#fbecea;color:#a3361c">' + anz.error + ' Fehler</span></div><ul class="pruef">';
    var o = { error: 0, warning: 1, ok: 2 };
    pr.sort(function (a, b) { return o[a.level] - o[b.level]; }).forEach(function (x) { h += '<li class="' + x.level + '">' + esc(x.message) + ' <small>(' + esc(x.rule) + ')</small></li>'; });
    h += '</ul>';
    if (e.seller && e.seller.vatId) h += '<p class="klein">USt-IdNr. des Verkäufers beim BZSt bzw. in VIES prüfen: <a href="https://looksgoods.de/e-rechnung-viewer/" target="_blank" rel="noopener">online auf looksgoods.de</a> (die Nummer wird dabei an VIES übermittelt).</p>';
    h += '</div>';
    aus.innerHTML = h;
    aus.querySelectorAll('[data-anhang]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var x = e.attachments[+a.dataset.anhang];
        if (window.ERHost && window.ERHost.speichern) { window.ERHost.speichern(x); return; }
        try {
          var bin = atob(x.base64.replace(/\s/g, '')), u = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
          var url = URL.createObjectURL(new Blob([u], { type: x.mimeCode })), l = document.createElement('a');
          l.href = url; l.download = x.filename; document.body.appendChild(l); l.click(); l.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        } catch (er) { alert('Der Anhang ist beschädigt und kann nicht gespeichert werden.'); }
      });
    });
    if ($('er-drucken')) $('er-drucken').hidden = false;
    meld.className = '';
    meld.textContent = anz.error ? 'Rechnung gelesen. Die Prüfung hat ' + anz.error + ' Fehler gefunden.' : 'Rechnung gelesen. Die Prüfung hat keine Fehler gefunden.';
    document.title = (ART[e.typeCode] || 'Rechnung') + ' ' + e.number + ' – E-Rechnung Viewer';
  }

  function fehler(er) {
    meld.className = 'fehler';
    meld.textContent = (er && FEHLER[er.code]) || (er && er.message) || 'Die Datei konnte nicht gelesen werden.';
    aus.innerHTML = ''; if ($('er-drucken')) $('er-drucken').hidden = true;
  }
  function anzeigen(input, name) {
    meld.className = ''; meld.textContent = 'Lese ' + name + ' …';
    XR.read(input).then(function (e) { zeige(e, name); }).catch(fehler);
  }
  function datei(f) { if (f) f.arrayBuffer().then(function (b) { anzeigen(b, f.name); }).catch(fehler); }

  window.ERViewer = { anzeigen: anzeigen };
  var drop = $('er-drop'), inp = $('er-datei');
  if (drop && inp) {
    inp.addEventListener('change', function () { datei(inp.files[0]); });
    ['dragenter', 'dragover'].forEach(function (t) { drop.addEventListener(t, function (ev) { ev.preventDefault(); drop.classList.add('ueber'); }); });
    ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function (ev) { ev.preventDefault(); drop.classList.remove('ueber'); }); });
    drop.addEventListener('drop', function (ev) { if (ev.dataTransfer.files[0]) datei(ev.dataTransfer.files[0]); });
    window.addEventListener('dragover', function (ev) { ev.preventDefault(); });
    window.addEventListener('drop', function (ev) { ev.preventDefault(); if (ev.dataTransfer.files[0]) datei(ev.dataTransfer.files[0]); });
  }
  if ($('er-drucken')) $('er-drucken').addEventListener('click', function () { window.print(); });

  // Übergabe aus erkennen.js (lokal geöffnete XML-Datei)
  var key = location.hash.slice(1);
  if (/^r\d+$/.test(key) && window.chrome && chrome.storage && chrome.storage.session) {
    chrome.storage.session.get(key).then(function (o) {
      chrome.storage.session.remove(key);
      if (o[key]) anzeigen(o[key].xml, o[key].name);
    });
  }
})();
