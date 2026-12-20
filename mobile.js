/* Hive Marketing: zachowanie na telefonach (menu, pasek kontaktu, kropki karuzel). Wygląd w mobile.css. */
(() => {
  const header = document.querySelector('header');
  const nav = header && header.querySelector('nav');
  const cta = header && header.querySelector('.wrap > .btn');
  const mq = matchMedia('(max-width: 900px)');
  const onHome = !!document.getElementById('cennik');
  const home = onHome ? '' : (location.pathname.endsWith('.html') ? 'index.html' : '/');

  /* --- Menu-hamburger --- */
  if (nav) {
    nav.id = nav.id || 'menu';
    const btn = document.createElement('button');
    btn.className = 'burger';
    btn.type = 'button';
    btn.setAttribute('aria-controls', nav.id);
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Otwórz menu');
    btn.innerHTML = '<span></span>';
    header.querySelector('.wrap').appendChild(btn);

    if (cta) {
      const c = cta.cloneNode(true);
      c.className = 'menu-cta';
      c.textContent = 'Umów darmową rozmowę';
      nav.appendChild(c);
      const n = document.createElement('p');
      n.className = 'menu-note';
      n.textContent = '30 minut przez telefon, bez zobowiązań.';
      nav.appendChild(n);
    }

    const setH = () => document.documentElement.style.setProperty('--hh', header.getBoundingClientRect().height + 'px');
    const toggle = open => {
      nav.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    };
    btn.addEventListener('click', () => { setH(); toggle(!nav.classList.contains('open')); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); btn.focus(); }
    });
    mq.addEventListener('change', () => { if (!mq.matches) toggle(false); });
    addEventListener('resize', setH, { passive: true });
    setH();
  }

  /* --- Pasek kontaktu na dole ekranu --- */
  const bar = document.createElement('div');
  bar.className = 'mbar';
  bar.innerHTML = `<a class="m1" href="${home}#cennik">Cennik</a><a class="m2" href="${home}#kontakt">Darmowa rozmowa</a>`;
  document.body.appendChild(bar);
  const contact = document.getElementById('kontakt');
  let contactVisible = false;
  if (contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; upd(); }, { threshold: 0.05 }).observe(contact);
  }
  const upd = () => bar.classList.toggle('show', scrollY > 420 && !contactVisible);
  addEventListener('scroll', upd, { passive: true });
  upd();

  /* --- Kropki pod przesuwanymi kartami --- */
  const carousel = (track, after, label) => {
    if (!track) return;
    const items = [...track.children].filter(el => el.nodeType === 1);
    if (items.length < 2) return;
    const dots = document.createElement('div');
    dots.className = 'dots';
    dots.setAttribute('aria-label', label);
    const pos = el => el.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    const pad = () => parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    const ordered = () => [...items].sort((a, b) => pos(a) - pos(b));
    items.forEach((_, i) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('aria-label', `Karta ${i + 1} z ${items.length}`);
      d.addEventListener('click', () => {
        const el = ordered()[i];
        track.scrollTo({ left: pos(el) - pad(), behavior: 'smooth' });
      });
      dots.appendChild(d);
    });
    const hint = document.createElement('div');
    hint.className = 'swipe';
    hint.textContent = 'Przesuń palcem, żeby zobaczyć więcej';
    after.after(dots, hint);
    const mark = () => {
      const list = ordered();
      const x = track.scrollLeft + pad() + track.clientWidth * 0.3;
      let idx = 0;
      list.forEach((el, i) => { if (pos(el) <= x) idx = i; });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) idx = list.length - 1;
      [...dots.children].forEach((d, i) => d.setAttribute('aria-current', String(i === idx)));
    };
    track.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    addEventListener('resize', mark, { passive: true });
    mark();
  };
  const strip = document.querySelector('.strip .wrap');
  carousel(strip, strip, 'Problemy klientów');
  const plans = document.querySelector('.plans');
  carousel(plans, plans, 'Pakiety');
})();
