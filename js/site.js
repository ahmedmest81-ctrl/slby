{
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const wurzel = document.documentElement, kopf = $('#kopf');

  // Kopfzeile wird beim Scrollen kompakter
  const kompakt = () => kopf.classList.toggle('kompakt', scrollY > 24);
  addEventListener('scroll', kompakt, { passive: true }); kompakt();

  // Handymenü: deckt die Seite ab, der Rest ist solange nicht erreichbar
  const knopf = $('#menue-knopf'), rest = $$('main, .nacht'), schmal = matchMedia('(max-width: 1000px)');
  const menue = (auf) => {
    wurzel.classList.toggle('menue-offen', auf);
    knopf.setAttribute('aria-expanded', auf);
    knopf.textContent = auf ? 'Schließen' : 'Menü';
    rest.forEach((e) => { e.inert = auf; });
  };
  knopf.addEventListener('click', () => menue(!wurzel.classList.contains('menue-offen')));
  $('#menue nav').addEventListener('click', (e) => { if (e.target.closest('a')) menue(false); });
  $('.marke').addEventListener('click', () => menue(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && wurzel.classList.contains('menue-offen')) { menue(false); knopf.focus(); } });
  schmal.addEventListener('change', () => menue(false));

  // Leistungen und Preise auf- und zuklappen
  const offen = (b) => b.getAttribute('aria-expanded') === 'true';
  const setze = (b, auf) => b.setAttribute('aria-expanded', auf);
  const preise = $$('.preise .klappe button'), alle = $('#preise-alle');
  const beschrifte = () => { alle.textContent = preise.every(offen) ? 'Alle Preise schließen' : 'Alle Preise öffnen'; };
  const orte = $$('.standorte h3 button');
  const schalte = (b, auf) => { if (auf && orte.includes(b)) orte.forEach((o) => setze(o, false)); setze(b, auf); beschrifte(); };
  $$('.klappe button[aria-expanded]').forEach((b) => b.addEventListener('click', () => schalte(b, !offen(b))));
  alle.addEventListener('click', () => { const auf = !preise.every(offen); preise.forEach((b) => setze(b, auf)); beschrifte(); });
  // Ein Link auf eine Preisgruppe, einen Schwerpunkt oder einen Standort öffnet auch die Liste dort
  const oeffne = (h) => { const b = /^#(preis-\d|leistungen-\w+|ort-\d+)$/.test(h) && $(`${h} button[aria-expanded]`); if (b) schalte(b, true); };
  addEventListener('hashchange', () => oeffne(location.hash)); oeffne(location.hash);
  $$('a[href^="#preis-"], a[href^="#leistungen-"], a[href^="#ort-"]').forEach((a) => a.addEventListener('click', () => oeffne(a.getAttribute('href'))));

  // Fotos kommen beim Scrollen kaum merklich näher (nur für Browser ohne CSS-Scroll-Animationen)
  if (!CSS.supports('animation-timeline: view()') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fotos = $$('.hero-bild img').map((bild) => ({ bild, rahmen: bild.parentElement, held: !!bild.closest('.hero-bild') }));
    let wartet = false;
    const naeher = () => {
      wartet = false;
      fotos.forEach(({ bild, rahmen, held }) => {
        const r = rahmen.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const weg = held ? scrollY / innerHeight : (innerHeight - r.top) / (innerHeight + r.height);
        bild.style.scale = 1 + Math.min(1, Math.max(0, weg)) * (held ? .06 : .08);
      });
    };
    const melde = () => { if (!wartet) { wartet = true; requestAnimationFrame(naeher); } };
    addEventListener('scroll', melde, { passive: true }); addEventListener('resize', melde); naeher();
  }

  // Terminfenster: öffnet sich mit dem passenden Anliegen
  const termin = $('#termin');
  $$('[data-termin]').forEach((b) => b.addEventListener('click', () => {
    if (wurzel.classList.contains('menue-offen')) menue(false);
    $$('details', termin).forEach((d) => { d.open = d.dataset.anliegen === b.dataset.termin; });
    termin.showModal();
  }));
  $('#termin-zu').addEventListener('click', () => termin.close());
  termin.addEventListener('click', (e) => { if (e.target === termin) termin.close(); });
}
