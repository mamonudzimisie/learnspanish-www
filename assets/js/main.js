(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const BOOKS = window.LS_BOOKS;

  const buyButton = (b, cls = '') => b.amazon
    ? `<a class="btn btn-primary ${cls}" href="${b.amazon}" target="_blank" rel="noopener">Buy on Amazon</a>`
    : `<span class="btn btn-soon ${cls}" aria-disabled="true">Coming soon</span>`;

  /* ---------- Hero: cover lying on a puzzle page ---------- */
  const hero = BOOKS[0];
  $('[data-hero-desk]').innerHTML = `
    <div class="desk-page"><img src="${hero.samples}1.webp" alt="" width="1105" height="1430" loading="eager"></div>
    <a class="desk-cover" href="#${hero.id}" aria-label="Volume ${hero.volume}: ${esc(hero.level)}">
      <img src="${hero.cover}" alt="" width="900" height="1165" fetchpriority="high">
    </a>`;

  /* ---------- Books ---------- */
  $('[data-books]').innerHTML = BOOKS.map((b) => `
    <article class="book" id="${b.id}" style="--c:${b.color};--ink-c:${b.ink};--a:${b.accent}">
      <div class="book-cover"><img src="${b.cover}" alt="Cover: Spanish Word Search, Volume ${b.volume} — ${esc(b.level)}" width="900" height="1165" loading="lazy"></div>
      <div class="book-body">
        <p class="book-level">Volume ${b.volume} · ${esc(b.level)} · ${esc(b.cefr)}</p>
        <h3>${esc(b.title)}</h3>
        <p class="book-tagline">${esc(b.tagline)}</p>
        <p class="book-desc">${esc(b.description)}</p>
        <ul class="book-features">${b.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        ${buyButton(b)}
      </div>
    </article>`).join('');

  /* ---------- Look inside ---------- */
  const tabs = $('[data-tabs]');
  const pages = $('[data-pages]');
  const labels = ['Puzzle', 'Puzzle', 'Solutions'];
  tabs.innerHTML = BOOKS.map((b, i) => `
    <button role="tab" style="--c:${b.color};--ink-c:${b.ink}" data-i="${i}" aria-selected="${i === 0}">Vol. ${b.volume} · ${esc(b.level)}</button>`).join('');
  const showBook = (i) => {
    const b = BOOKS[i];
    [...tabs.children].forEach((t, j) => t.setAttribute('aria-selected', String(j === i)));
    pages.innerHTML = (b.sampleLabels || labels).map((l, n) => `
      <figure class="page">
        <img src="${b.samples}${n + 1}.webp" alt="Sample page from Volume ${b.volume}: ${l.toLowerCase()}" width="1105" height="1430" loading="lazy">
        <figcaption>${l}</figcaption>
      </figure>`).join('');
  };
  tabs.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (t) showBook(+t.dataset.i);
  });
  showBook(0);

  /* ---------- Lightbox ---------- */
  const lb = $('[data-lightbox]');
  const lbImg = $('[data-lightbox-img]');
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  pages.addEventListener('click', (e) => {
    const img = e.target.closest('img');
    if (!img) return;
    lbImg.src = img.src; lbImg.alt = img.alt;
    lb.hidden = false; document.body.style.overflow = 'hidden';
    $('[data-lightbox-close]').focus();
  });
  lb.addEventListener('click', (e) => { if (e.target !== lbImg) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) close(); });
})();
