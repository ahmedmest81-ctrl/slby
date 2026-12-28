{
  const $ = (s) => document.querySelector(s);

  // Handymenü
  const kopf = $('.site-header'), knopf = $('#menue-knopf');
  const menue = (offen) => { kopf.classList.toggle('menue-offen', offen); knopf.setAttribute('aria-expanded', offen); knopf.textContent = offen ? 'Schließen' : 'Menü'; };
  knopf.addEventListener('click', () => menue(!kopf.classList.contains('menue-offen')));
  $('#hauptmenue').addEventListener('click', (e) => { if (e.target.closest('a')) menue(false); });

  // Preisliste: Gruppen auf- und zuklappen
  const bars = [...document.querySelectorAll('.preis-bar')], alle = $('#preise-alle');
  const offen = (b) => b.getAttribute('aria-expanded') === 'true';
  const setze = (b, o) => { b.setAttribute('aria-expanded', o); document.getElementById(b.getAttribute('aria-controls')).hidden = !o; };
  const beschrifte = () => { alle.textContent = bars.every(offen) ? 'Alle Preise schließen' : 'Alle Preise öffnen'; };
  bars.forEach((b) => { setze(b, offen(b)); b.addEventListener('click', () => { setze(b, !offen(b)); beschrifte(); }); });
  alle.addEventListener('click', () => { const o = !bars.every(offen); bars.forEach((b) => setze(b, o)); beschrifte(); });

  // Terminfenster
  const termin = $('#termin');
  document.querySelectorAll('[data-termin]').forEach((b) => b.addEventListener('click', () => { menue(false); termin.showModal(); }));
  $('#termin-zu').addEventListener('click', () => termin.close());
  termin.addEventListener('click', (e) => { if (e.target === termin || e.target.closest('a')) termin.close(); });

  // Nächster Ordinationstag aus den festen Wochenzeiten (später: Calendly).
  // Feiertage und Urlaub sind hier noch nicht berücksichtigt.
  const ZEITEN = [ // Wochentag (0 = Sonntag), von, bis, Ort
    [1, '08:30', '13:00', 'Schwindgasse 6, 1040 Wien'],
    [1, '14:30', '19:00', 'Oberlaa, 1100 Wien'],
    [2, '08:30', '20:00', 'Schwindgasse 6, 1040 Wien'],
    [6, '08:30', '20:00', 'Schwindgasse 6, 1040 Wien'],
  ];
  const wien = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Vienna' }));
  const jetzt = String(wien.getHours()).padStart(2, '0') + ':' + String(wien.getMinutes()).padStart(2, '0');
  for (let i = 0; i < 8; i++) {
    const tag = new Date(wien.getFullYear(), wien.getMonth(), wien.getDate() + i);
    const z = ZEITEN.find(([t, , bis]) => t === tag.getDay() && (i > 0 || bis > jetzt));
    if (!z) continue;
    const name = tag.toLocaleDateString('de-AT', { weekday: 'long' });
    $('#naechster-tag').textContent = `${name}, ${tag.getDate()}.${tag.getMonth() + 1}. · ${z[3]} · ${z[1]} bis ${z[2]}`;
    break;
  }
}
