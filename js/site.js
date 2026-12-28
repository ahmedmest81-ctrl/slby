{
  const $ = (s) => document.querySelector(s);

  // Handymenü
  const kopf = $('.site-header'), knopf = $('#menue-knopf');
  const menue = (offen) => { kopf.classList.toggle('menue-offen', offen); knopf.setAttribute('aria-expanded', offen); knopf.textContent = offen ? 'Schließen' : 'Menü'; };
  knopf.addEventListener('click', () => menue(!kopf.classList.contains('menue-offen')));
  $('#hauptmenue').addEventListener('click', (e) => { if (e.target.closest('a')) menue(false); });

  // Hintergrund umschalten (Sand / Graubeige), nur zum Vergleichen im Entwurf
  const wahl = [...document.querySelectorAll('[data-grund-wahl]')], wurzel = document.documentElement;
  const grund = (g) => {
    if (g === 'graubeige') wurzel.dataset.grund = g; else delete wurzel.dataset.grund;
    wahl.forEach((b) => b.setAttribute('aria-pressed', b.dataset.grundWahl === g));
    $('meta[name=theme-color]').content = g === 'graubeige' ? '#DAD6CD' : '#EADED2';
    try { localStorage.setItem('grund', g); } catch (e) {}
  };
  grund(wurzel.dataset.grund || 'sand');
  wahl.forEach((b) => b.addEventListener('click', () => grund(b.dataset.grundWahl)));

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
}
