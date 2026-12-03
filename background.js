// Klick aufs Symbol öffnet den Viewer. Erkannte lokale XML-Rechnungen (file://) werden übergeben.
chrome.action.onClicked.addListener(() => chrome.tabs.create({ url: chrome.runtime.getURL('viewer.html') }));
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (!msg || msg.typ !== 'rechnung' || typeof msg.xml !== 'string' || msg.xml.length > 20e6) return;
  const id = String(Date.now());
  chrome.storage.session.set({ ['r' + id]: { xml: msg.xml, name: msg.name || 'rechnung.xml' } }).then(() => {
    const url = chrome.runtime.getURL('viewer.html#r' + id);
    if (sender.tab && sender.tab.id != null) chrome.tabs.update(sender.tab.id, { url });
    else chrome.tabs.create({ url });
  });
});
