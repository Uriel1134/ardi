/**
 * ARDI DU PATRIMOINE — Site public multipage
 * - Habillage commun (en-tête, menu, pied de page « cartouche », dialogue devis)
 * - Transition « changement de planche » entre les pages
 * - Logique propre à chaque page (body[data-page])
 * Données via ArdiAPI (api.js) : modifiables depuis l'espace d'administration.
 */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n, l = 2) => String(n).padStart(l, '0');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
  const ARROW_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 12H4m6-6-6 6 6 6"/></svg>';
  const CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const FALLBACK_IMG = 'https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=1200&q=80';

  /* Les six planches du site */
  const SHEETS = [
    { id: 'agence', n: '01', title: "L'agence", href: 'agence.html' },
    { id: 'expertises', n: '02', title: 'Expertises', href: 'expertises.html' },
    { id: 'projets', n: '03', title: 'Projets', href: 'projets.html' },
    { id: 'equipe', n: '04', title: 'Équipe', href: 'equipe.html' },
    { id: 'journal', n: '05', title: 'Journal', href: 'journal.html' },
    { id: 'contact', n: '06', title: 'Contact', href: 'contact.html' },
  ];
  const PAGE = document.body.dataset.page || 'accueil';
  const PARENT = { projet: 'projets', article: 'journal' }[PAGE] || PAGE;
  const CURRENT = SHEETS.find((s) => s.id === PARENT);

  const STATUS = {
    'Réalisé': { cls: 'done', label: 'Livré' },
    "En cours d'exécution": { cls: 'live', label: 'En chantier' },
    'En étude': { cls: 'study', label: 'En étude' },
    'À venir': { cls: 'next', label: 'À venir' },
  };
  const statusHtml = (s) => {
    const st = STATUS[s] || { cls: 'study', label: s || '—' };
    return `<span class="status status--${st.cls}"><i></i>${esc(st.label)}</span>`;
  };
  const projectUrl = (p) => `projet.html?id=${encodeURIComponent(p.id)}`;
  const articleUrl = (n) => `article.html?id=${encodeURIComponent(n.id)}`;

  let company = null;
  let projectsCache = null;
  let newsCache = null;

  const getProjects = async () => {
    if (!projectsCache) {
      try { projectsCache = await ArdiAPI.getProjects(); } catch (e) { projectsCache = []; }
      projectsCache.forEach((p, i) => { p._ref = `N° ${pad(i + 1, 3)}`; });
    }
    return projectsCache;
  };
  const getNews = async () => {
    if (!newsCache) { try { newsCache = await ArdiAPI.getNews(); } catch (e) { newsCache = []; } }
    return newsCache;
  };

  /* ==================================================================
     1. HABILLAGE COMMUN
     ================================================================== */
  function renderShell() {
    const navItems = [{ id: 'accueil', title: 'Accueil', href: 'index.html' }, ...SHEETS];
    const nav = navItems.map((s) => `<li><a href="${s.href}" class="${s.id === PARENT ? 'is-active' : ''}" ${s.id === PARENT ? 'aria-current="page"' : ''}>${esc(s.title)}</a></li>`).join('');

    document.body.insertAdjacentHTML('afterbegin', `
      <a class="sr-only" href="#main">Aller au contenu</a>
      <header class="header ${PAGE === 'accueil' ? '' : 'is-solid'}" id="header">
        <div class="wrap header__inner">
          <a href="index.html" class="header__logo" aria-label="ARDI du Patrimoine — accueil">
            <img src="assets/images/logo-color-mark.png" alt="ARDI du Patrimoine" width="900" height="179">
          </a>
          <nav class="header__nav" aria-label="Navigation principale"><ul>${nav}</ul></nav>
          <div class="header__actions">
            <button class="btn btn--navy btn--sm" data-quote>Demander une étude ${ARROW}</button>
            <button class="burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
          </div>
        </div>
        <div class="header__progress" aria-hidden="true"></div>
      </header>
      <div class="menu" id="menu" aria-hidden="true">
        <ol>
          <li class="menu__home"><a href="index.html">Accueil</a></li>
          ${SHEETS.map((s) => `<li><a href="${s.href}">${esc(s.title)}</a></li>`).join('')}
        </ol>
        <div class="menu__foot">
          <a href="tel:+22996436850" class="dynamic-phone">+229 96 43 68 50 · +229 69 05 38 64</a>
          <a href="mailto:ardidupatrimoine@gmail.com" class="dynamic-email">ardidupatrimoine@gmail.com</a>
          <button class="btn btn--gold btn--block" data-quote>Demander une étude ${ARROW}</button>
        </div>
      </div>`);

    const d = new Date();
    const sheetNo = CURRENT ? CURRENT.n : '00';
    const sheetTitle = CURRENT ? CURRENT.title : 'Accueil';

    document.body.insertAdjacentHTML('beforeend', `
      <footer class="footer">
        <div class="wrap">
          <div class="footer__top">
            <p class="footer__claim">Ensemble, construisons <span>votre patrimoine.</span></p>
            <div>
              <h4>Planches</h4>
              <ul class="footer__links">
                <li><a href="index.html">00 — Accueil</a></li>
                ${SHEETS.map((s) => `<li><a href="${s.href}">${s.n} — ${esc(s.title)}</a></li>`).join('')}
              </ul>
            </div>
            <div>
              <h4>Pôles</h4>
              <ul class="footer__links">
                <li><a href="expertises.html#pole-a">A — Études &amp; ingénierie</a></li>
                <li><a href="expertises.html#pole-b">B — Construction &amp; travaux</a></li>
                <li><a href="expertises.html#pole-c">C — Expertise &amp; diagnostic</a></li>
                <li><a href="expertises.html#pole-d">D — Gestion du patrimoine</a></li>
              </ul>
            </div>
          </div>
          <div class="cartouche">
            <div class="cartouche__logo"><img src="assets/images/logo-white-mark.png" alt="ARDI du Patrimoine" loading="lazy"></div>
            <dl><dt>Maître d'ouvrage</dt><dd>Vous</dd></dl>
            <dl><dt>Objet</dt><dd>Votre patrimoine</dd></dl>
            <dl><dt>Planche</dt><dd>${esc(sheetTitle)}</dd></dl>
            <dl class="cartouche__last"><dt>Indice</dt><dd>A</dd></dl>
            <dl class="cartouche__wide bottom"><dt>Siège</dt><dd class="dynamic-address">Sékandji Maison / EHOUMI C/449, Bénin</dd></dl>
            <dl class="bottom"><dt>Téléphone</dt><dd><a href="tel:+22996436850" class="dynamic-phone-first">+229 96 43 68 50</a></dd></dl>
            <dl class="bottom cartouche__last"><dt>Date · Feuille</dt><dd>${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} · ${sheetNo}/06</dd></dl>
          </div>
          <div class="footer__legal">
            <span>© ${d.getFullYear()} ARDI du Patrimoine — Concevoir · Étudier · Réaliser</span>
            <span><a href="mailto:ardidupatrimoine@gmail.com" class="dynamic-email">ardidupatrimoine@gmail.com</a> · <a href="admin.html" data-no-transition>Espace collaborateurs</a></span>
          </div>
        </div>
      </footer>

      <a href="https://wa.me/22996436850" id="whatsappFloatingBtn" class="wa" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24ZM9.11 7.42c-.17 0-.45.06-.69.32-.24.26-.92.9-.92 2.2s.94 2.56 1.08 2.75c.14.18 1.85 2.81 4.46 3.94 2.18.94 2.62.75 3.09.71.47-.04 1.52-.62 1.74-1.24.22-.62.22-1.15.15-1.26-.07-.11-.25-.17-.51-.3-.26-.13-1.53-.76-1.77-.84-.24-.08-.41-.12-.58.14-.17.26-.66.83-.81 1-.15.17-.3.19-.56.06-.26-.13-1.1-.4-2.1-1.29-.78-.7-1.31-1.56-1.46-1.82-.15-.26-.02-.4.11-.53.12-.12.26-.3.4-.46.14-.16.19-.27.28-.45.09-.18.04-.33-.02-.46-.06-.13-.54-1.31-.74-1.8-.2-.49-.4-.42-.55-.43l-.47-.01Z"/></svg>
        <i aria-hidden="true"></i><span>WhatsApp</span>
      </a>

      <div class="overlay" id="quoteModal" aria-hidden="true">
        <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="quoteTitle">
          <div class="dialog__head">
            <div>
              <p class="mono" style="color:var(--gold-deep)">Sans engagement · Réponse sous 24 h</p>
              <h2 id="quoteTitle">Demander une étude</h2>
            </div>
            <button class="close" data-close aria-label="Fermer"><i>${CLOSE}</i></button>
          </div>
          <p>Quelques lignes suffisent. Un ingénieur vous rappelle pour préciser le besoin.</p>
          <form id="modalQuoteForm" novalidate>
            <div class="form-grid">
              <div class="f"><label for="q-name">Nom et prénom *</label><input id="q-name" type="text" name="name" required autocomplete="name"></div>
              <div class="f"><label for="q-phone">Téléphone *</label><input id="q-phone" type="tel" name="phone" required autocomplete="tel" placeholder="+229"></div>
              <div class="f"><label for="q-email">Courriel *</label><input id="q-email" type="email" name="email" required autocomplete="email"></div>
              <div class="f"><label for="modalServiceSelect">Domaine *</label>
                <select name="service" id="modalServiceSelect" required>
                  <option value="Études Techniques & Ingénierie">Études &amp; ingénierie</option>
                  <option value="Construction & Travaux">Construction &amp; travaux</option>
                  <option value="Expertise & Diagnostic Immobilier">Expertise &amp; diagnostic</option>
                  <option value="Gestion & Valorisation du Patrimoine">Gestion du patrimoine</option>
                  <option value="Autre demande">Autre</option>
                </select>
              </div>
              <div class="f f--full"><label for="modalSubjectInput">Projet concerné *</label><input type="text" name="subject" id="modalSubjectInput" required placeholder="Ex. construction R+2, expertise humidité…"></div>
              <div class="f f--full"><label for="q-message">Détails *</label><textarea id="q-message" name="message" required rows="3" placeholder="Surface, commune, nature des travaux…"></textarea></div>
            </div>
            <div class="form-foot">
              <small>Vos informations servent uniquement à répondre à votre demande.</small>
              <button type="submit" class="btn btn--gold">Envoyer ${ARROW}</button>
            </div>
          </form>
          <div class="form-done" data-done></div>
        </div>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
      <div class="preview" id="preview" aria-hidden="true"><img alt=""></div>
      <div class="pt" id="pt" aria-hidden="true"><div class="pt__panel"><span class="pt__n"></span><span class="pt__t"></span><span class="pt__line"></span></div></div>
    `);
  }

  /* Coordonnées dynamiques (modifiables depuis l'admin) */
  function applyCompany(c) {
    if (!c) return;
    const phones = Array.isArray(c.phones) ? c.phones : [];
    const tel = phones[0] ? `tel:${phones[0].replace(/\s+/g, '')}` : null;
    $$('.dynamic-phone').forEach((el) => {
      if (!phones.length) return;
      el.innerHTML = el.closest('.c-line--big') ? phones.map(esc).join('<br>') : phones.map(esc).join(' · ');
      if (el.tagName === 'A' && tel) el.href = tel;
    });
    $$('.dynamic-phone-first').forEach((el) => {
      if (!phones[0]) return;
      el.textContent = phones[0];
      if (el.tagName === 'A') el.href = tel;
    });
    $$('.dynamic-email').forEach((el) => {
      if (!c.email) return;
      el.textContent = c.email;
      if (el.tagName === 'A') el.href = `mailto:${c.email}`;
    });
    $$('.dynamic-address').forEach((el) => { if (c.address) el.textContent = c.address; });
    $$('.dynamic-email-href').forEach((el) => { if (c.email) el.href = el.href.replace(/^mailto:[^?]*/, `mailto:${c.email}`); });
    const wa = $('#whatsappFloatingBtn');
    if (wa && c.whatsapp) wa.href = `https://wa.me/${waNumber()}?text=${encodeURIComponent("Bonjour ARDI du Patrimoine, je souhaite échanger au sujet d'un projet.")}`;
  }
  const waNumber = () => ((company && company.whatsapp) || '22996436850').replace(/\D/g, '');

  /* En-tête : état collé + progression de lecture */
  function initHeader() {
    const header = $('#header');
    const bar = $('.header__progress');
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      header.classList.toggle('is-stuck', y > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  function initMenu() {
    const burger = $('#burger');
    const menu = $('#menu');
    const set = (open) => {
      document.body.classList.toggle('menu-open', open);
      document.body.classList.toggle('is-locked', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      menu.setAttribute('aria-hidden', String(!open));
    };
    burger.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
    $$('button', menu).forEach((a) => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  }

  /* ------------------------------------------------------------------
     Transition « changement de planche »
     ------------------------------------------------------------------ */
  function sheetLabelFor(url) {
    const file = (url.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
    if (file === 'index' || file === '') return ['00', 'Accueil'];
    if (file === 'projet') return ['03', 'Fiche projet'];
    if (file === 'article') return ['05', 'Journal'];
    const s = SHEETS.find((x) => x.id === file);
    return s ? [s.n, s.title] : null;
  }

  function go(href) {
    const url = new URL(href, location.href);
    const label = sheetLabelFor(url);
    if (reduceMotion || !label) { location.href = url.href; return; }
    const pt = $('#pt');
    $('.pt__n', pt).textContent = `PL. ${label[0]}`;
    $('.pt__t', pt).textContent = label[1];
    try { sessionStorage.setItem('ardi.pt', `PL. ${label[0]} — ${label[1]}`); } catch (e) { /* ignore */ }
    pt.classList.add('is-leaving');
    setTimeout(() => { location.href = url.href; }, 560);
  }

  function initTransitions() {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-no-transition')) return;
      const url = new URL(a.getAttribute('href'), location.href);
      if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
      // Ancre sur la même page : défilement simple
      if (url.pathname === location.pathname && url.search === location.search) return;
      e.preventDefault();
      go(url.href);
    });
    // Retour arrière (cache du navigateur) : retirer le rideau
    window.addEventListener('pageshow', (e) => { if (e.persisted) $('#pt').classList.remove('is-leaving'); });
    // Fin de l'entrée : libérer la page
    setTimeout(() => document.documentElement.classList.remove('pt-enter'), 1100);
  }

  /* ------------------------------------------------------------------
     Aperçu image qui suit le curseur ([data-preview])
     ------------------------------------------------------------------ */
  function initPreview() {
    const box = $('#preview');
    if (!box || !finePointer || reduceMotion) return;
    const img = $('img', box);
    let tx = 0, ty = 0, x = 0, y = 0, raf = null;
    const tick = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      box.style.transform = `translate(${x}px, ${y}px) rotate(${(tx - x) * 0.03}deg)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : null;
    };
    const hide = () => box.classList.remove('is-on');

    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest('[data-preview]');
      if (!el || window.innerWidth < 1024 || el.closest('.is-open')) return;
      if (img.getAttribute('src') !== el.dataset.preview) img.src = el.dataset.preview;
      if (!box.classList.contains('is-on')) { tx = x = e.clientX + 28; ty = y = e.clientY - 110; }
      box.classList.add('is-on');
    });
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest('[data-preview]');
      if (!el || el.closest('.is-open')) return hide();
      tx = e.clientX + 28; ty = e.clientY - 110;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    window.addEventListener('scroll', hide, { passive: true });
  }

  /* ------------------------------------------------------------------
     Dialogue devis & formulaires
     ------------------------------------------------------------------ */
  let lastFocus = null;
  function openOverlay(id) {
    const ov = document.getElementById(id);
    if (!ov) return;
    lastFocus = document.activeElement;
    ov.classList.add('is-open');
    ov.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  }
  function closeAll() {
    $$('.overlay.is-open').forEach((ov) => {
      ov.classList.remove('is-open');
      ov.setAttribute('aria-hidden', 'true');
      setTimeout(() => resetDone(ov), 400);
    });
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  window.closeAllModals = closeAll;

  function openQuote(service = '', subject = '') {
    const sel = $('#modalServiceSelect');
    if (service && sel && [...sel.options].some((o) => o.value === service)) sel.value = service;
    if (subject) $('#modalSubjectInput').value = subject;
    openOverlay('quoteModal');
    setTimeout(() => { const f = $('#q-name'); if (f) f.focus({ preventScroll: true }); }, 120);
  }
  window.openQuoteModal = openQuote;

  function initModals() {
    $$('.overlay').forEach((ov) => {
      ov.addEventListener('click', (e) => { if (e.target === ov) closeAll(); });
      $$('[data-close]', ov).forEach((b) => b.addEventListener('click', closeAll));
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('.overlay.is-open')) closeAll(); });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-quote]');
      if (!b) return;
      e.preventDefault();
      openQuote(b.dataset.quote || '', b.dataset.subject || '');
    });
  }

  function initForms() {
    ['#pageContactForm', '#modalQuoteForm'].forEach((sel) => {
      const form = $(sel);
      if (form) form.addEventListener('submit', (e) => { e.preventDefault(); submit(form); });
    });
    const drop = $('#dropZone');
    const input = $('#pageFileAttachment');
    const label = $('#dropLabel');
    if (drop && input) {
      const show = () => {
        const f = input.files && input.files[0];
        label.innerHTML = f ? `<b>${esc(f.name)}</b> — ${(f.size / 1048576).toFixed(1).replace('.', ',')} Mo` : '<b>Ajouter des plans ou des photos</b> — PDF, DWG, JPG, 20 Mo max.';
      };
      input.addEventListener('change', show);
      ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
      ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('is-over')));
      drop.addEventListener('drop', (e) => {
        e.preventDefault();
        if (e.dataTransfer && e.dataTransfer.files.length) { input.files = e.dataTransfer.files; show(); }
      });
    }
    // Pré-remplissage depuis l'adresse (contact.html?objet=...)
    const params = new URLSearchParams(location.search);
    const pageForm = $('#pageContactForm');
    if (pageForm && params.get('objet')) pageForm.subject.value = params.get('objet');
  }

  async function submit(form) {
    if (!form.checkValidity()) {
      const bad = form.querySelector(':invalid');
      toast(bad && bad.type === 'email' ? "Vérifiez l'adresse courriel." : "Merci de compléter les champs marqués d'un astérisque.", true);
      if (bad) bad.focus();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    const label = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Envoi…';
    const fd = new FormData(form);
    const file = fd.get('attachment');
    const data = {
      name: fd.get('name') || '',
      company: fd.get('company') || '',
      phone: fd.get('phone') || '',
      email: fd.get('email') || '',
      service: fd.get('service') || 'Non spécifié',
      subject: fd.get('subject') || 'Demande via le site internet',
      message: fd.get('message') || '',
      attachment: file && file.name ? file.name : null,
    };
    try {
      await ArdiAPI.sendMessage(data);
      const wa = `Bonjour ARDI du Patrimoine,\n\n${data.subject}\n${data.message}\n\n${data.name}${data.company ? ` (${data.company})` : ''}\n${data.phone} · ${data.email}`;
      const root = form.parentElement;
      const done = $('[data-done]', root);
      done.innerHTML = `
        <p class="mono">Demande enregistrée</p>
        <h3>Merci ${esc(String(data.name).split(' ')[0])}, nous revenons vers vous sous 24 heures ouvrées.</h3>
        <p>Un ingénieur va étudier votre demande «&nbsp;${esc(data.subject)}&nbsp;». Pour aller plus vite, vous pouvez aussi nous l'envoyer sur WhatsApp.</p>
        <div class="actions">
          <a class="btn btn--navy" target="_blank" rel="noopener" href="https://wa.me/${waNumber()}?text=${encodeURIComponent(wa)}">Envoyer aussi sur WhatsApp ${ARROW}</a>
          <button type="button" class="link-arrow" data-again>Nouvelle demande</button>
        </div>`;
      form.reset();
      const dl = $('#dropLabel');
      if (dl && form.id === 'pageContactForm') dl.innerHTML = '<b>Ajouter des plans ou des photos</b> — PDF, DWG, JPG, 20 Mo max.';
      root.classList.add('is-done');
      form.classList.add('is-hidden');
      done.classList.add('is-on');
      $('[data-again]', done).addEventListener('click', () => resetDone(root));
    } catch (err) {
      toast("L'envoi a échoué. Réessayez ou appelez-nous directement.", true);
    } finally {
      btn.disabled = false;
      btn.innerHTML = label;
    }
  }
  function resetDone(root) {
    const form = $('form', root);
    const done = $('[data-done]', root);
    root.classList && root.classList.remove('is-done');
    $$('.is-done', root).forEach((el) => el.classList.remove('is-done'));
    if (form) form.classList.remove('is-hidden');
    if (done) { done.classList.remove('is-on'); done.innerHTML = ''; }
  }

  let toastTimer = null;
  function toast(msg, isError = false) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('is-error', isError);
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 4200);
  }

  /* Apparitions au défilement */
  let revealIO = null;
  function observeReveal(els) {
    if (!revealIO) return els.forEach((el) => el.classList.add('is-in'));
    els.forEach((el) => revealIO.observe(el));
  }
  function initReveal() {
    const els = $$('.reveal, .reveal-mask');
    if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
    revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const siblings = $$(':scope > .reveal', en.target.parentElement);
        const idx = Math.max(0, siblings.indexOf(en.target));
        en.target.style.transitionDelay = `${Math.min(idx, 5) * 70}ms`;
        en.target.classList.add('is-in');
        revealIO.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => revealIO.observe(el));
  }

  /* Navigation entre planches (bas de page) */
  function renderSheetNav() {
    const host = $('[data-sheet-nav]');
    if (!host || !CURRENT) return;
    const i = SHEETS.indexOf(CURRENT);
    const prev = i > 0 ? SHEETS[i - 1] : { n: '00', title: 'Accueil', href: 'index.html' };
    const next = SHEETS[i + 1] || { n: '00', title: 'Accueil', href: 'index.html' };
    host.innerHTML = `
      <div class="wrap sheet-nav__inner">
        <a class="sheet-nav__link" href="${prev.href}">
          <span class="mono">${ARROW_L} Planche précédente</span>
          <strong><em>${prev.n}</em> ${esc(prev.title)}</strong>
        </a>
        <a class="sheet-nav__link sheet-nav__link--next" href="${next.href}">
          <span class="mono">Planche suivante ${ARROW}</span>
          <strong><em>${next.n}</em> ${esc(next.title)}</strong>
        </a>
      </div>`;
  }

  /* ==================================================================
     2. PAGES
     ================================================================== */

  /* --- Accueil : loupe ---------------------------------------------- */
  function initLens() {
    const lens = $('#lens');
    if (!lens) return;
    const coords = $('#lensCoords');
    const W = 24.6, H = 13.85;
    let hovering = false, visible = true, t0 = performance.now();
    const place = (x, y) => {
      const r = lens.getBoundingClientRect();
      lens.style.setProperty('--x', `${x}px`);
      lens.style.setProperty('--y', `${y}px`);
      coords.textContent = `X ${((x / r.width) * W).toFixed(2).replace('.', ',')} · Y ${((1 - y / r.height) * H).toFixed(2).replace('.', ',')}`;
    };
    const radius = () => Math.round(Math.min(lens.clientWidth, lens.clientHeight) * 0.26);
    if (reduceMotion) {
      lens.style.setProperty('--r', `${radius()}px`);
      place(lens.clientWidth * 0.55, lens.clientHeight * 0.45);
    }
    lens.addEventListener('pointerenter', () => { hovering = true; lens.style.setProperty('--r', `${radius() * 0.75}px`); });
    lens.addEventListener('pointermove', (e) => { const r = lens.getBoundingClientRect(); place(e.clientX - r.left, e.clientY - r.top); });
    lens.addEventListener('pointerleave', () => { hovering = false; t0 = performance.now(); lens.style.setProperty('--r', `${radius()}px`); });
    if (reduceMotion) return;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(lens);
    lens.style.setProperty('--r', '0px');
    setTimeout(() => lens.style.setProperty('--r', `${radius()}px`), 700);
    const loop = (now) => {
      if (!hovering && visible) {
        const t = (now - t0) / 1000;
        place(lens.clientWidth * (0.5 + 0.28 * Math.sin(t * 0.35)), lens.clientHeight * (0.48 + 0.24 * Math.sin(t * 0.52 + 1)));
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  async function initHome() {
    initLens();
    const [projects, news] = await Promise.all([getProjects(), getNews()]);
    $$('[data-count="projects"]').forEach((el) => { el.textContent = pad(projects.length); });
    $$('[data-count="news"]').forEach((el) => { el.textContent = pad(news.length); });

    const notes = $('#homeNews');
    if (notes && news.length) {
      notes.innerHTML = news.slice(0, 3).map((n) => `
        <a class="ar-card reveal" href="${articleUrl(n)}">
          <div class="ar-card__img"><img src="${esc(n.image || FALLBACK_IMG)}" alt="" loading="lazy"></div>
          ${newsMeta(n)}
          <h3>${esc(n.title)}</h3>
        </a>`).join('');
      observeReveal($$('.reveal', notes));
    }

    const host = $('#featured');
    if (!host || !projects.length) return;
    const picks = projects.slice(0, 3);
    host.innerHTML = picks.map((p, i) => `
      <a class="feat ${i === 0 ? 'feat--lead' : ''} reveal" href="${projectUrl(p)}">
        <div class="feat__img"><img src="${esc(p.coverImage || FALLBACK_IMG)}" alt="" loading="lazy"><span class="p-card__ref">${esc(p._ref)}</span></div>
        <div class="p-card__meta">${statusHtml(p.status)}<span class="mono" style="color:var(--slate)">${esc(p.location || 'Bénin')}</span></div>
        <h3 class="p-card__title">${esc(p.title)}</h3>
      </a>`).join('');
    observeReveal($$('.reveal', host));
  }

  /* --- Expertises : accordéon ---------------------------------------- */
  function initServices() {
    const items = $$('.svc');
    if (!items.length) return;
    const toggle = (svc, force) => {
      const open = force ?? !svc.classList.contains('is-open');
      items.forEach((o) => { o.classList.remove('is-open'); $('.svc__head', o).setAttribute('aria-expanded', 'false'); });
      if (open) { svc.classList.add('is-open'); $('.svc__head', svc).setAttribute('aria-expanded', 'true'); }
      $('#preview') && $('#preview').classList.remove('is-on');
    };
    items.forEach((svc) => $('.svc__head', svc).addEventListener('click', () => toggle(svc)));
    // Ouvre le pôle ciblé par l'ancre (#pole-b), sinon le premier
    const target = location.hash && $(location.hash);
    toggle(target && target.classList.contains('svc') ? target : items[0], true);
  }

  /* --- Projets : registre -------------------------------------------- */
  const filter = { status: 'Tous', category: 'Toutes', location: 'Toutes', search: '' };
  let view = 'grid';
  try { view = localStorage.getItem('ardi.view') === 'list' ? 'list' : 'grid'; } catch (e) { /* stockage indisponible */ }

  async function initRegistry() {
    const host = $('#projectsGrid');
    if (!host) return;
    const projects = await getProjects();
    $$('[data-count="projects"]').forEach((el) => { el.textContent = pad(projects.length); });
    fillSelect('#filterCategory', 'Tous les domaines', projects.map((p) => p.category));
    fillSelect('#filterLocation', 'Toutes les villes', projects.map((p) => p.location));
    $$('#statusTabs .tab').forEach((t) => {
      const s = t.dataset.status;
      $('sup', t).textContent = pad(s === 'Tous' ? projects.length : projects.filter((p) => p.status === s).length);
    });

    // Filtre initial depuis l'adresse (projets.html?statut=Réalisé)
    const qs = new URLSearchParams(location.search).get('statut');
    if (qs && $(`#statusTabs .tab[data-status="${CSS.escape(qs)}"]`)) filter.status = qs;

    const syncTabs = () => $$('#statusTabs .tab').forEach((t) => {
      const on = t.dataset.status === filter.status;
      t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on));
    });
    syncTabs();
    $$('#statusTabs .tab').forEach((tab) => tab.addEventListener('click', () => { filter.status = tab.dataset.status; syncTabs(); render(); }));
    $('#filterCategory').addEventListener('change', (e) => { filter.category = e.target.value; render(); });
    $('#filterLocation').addEventListener('change', (e) => { filter.location = e.target.value; render(); });
    $('#projectSearchInput').addEventListener('input', (e) => { filter.search = e.target.value.toLowerCase().trim(); render(); });
    $$('.view-toggle button').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.view === view);
      b.addEventListener('click', () => {
        view = b.dataset.view;
        try { localStorage.setItem('ardi.view', view); } catch (e) { /* ignore */ }
        $$('.view-toggle button').forEach((o) => o.classList.toggle('is-active', o === b));
        render();
      });
    });
    host.addEventListener('click', (e) => {
      const row = e.target.closest('tr[data-href]');
      if (row) go(row.dataset.href);
    });
    host.addEventListener('keydown', (e) => {
      const row = e.target.closest('tr[data-href]');
      if (row && e.key === 'Enter') go(row.dataset.href);
    });

    function render() {
      const list = projects.filter((p) => {
        if (filter.status !== 'Tous' && p.status !== filter.status) return false;
        if (filter.category !== 'Toutes' && p.category !== filter.category) return false;
        if (filter.location !== 'Toutes' && p.location !== filter.location) return false;
        if (filter.search) {
          const hay = [p.title, p.shortDesc, p.location, p.client, p.category].join(' ').toLowerCase();
          if (!hay.includes(filter.search)) return false;
        }
        return true;
      });
      $$('[data-count="filtered"]').forEach((el) => { el.textContent = pad(list.length); });

      if (!list.length) {
        host.className = '';
        host.innerHTML = `
          <div class="empty">
            <strong>Aucun projet ne correspond à ces critères.</strong>
            <p>Élargissez la recherche ou revenez à l'ensemble du registre.</p>
            <button class="btn btn--line btn--sm" id="resetFilters">Tout afficher</button>
          </div>`;
        $('#resetFilters').addEventListener('click', () => {
          Object.assign(filter, { status: 'Tous', category: 'Toutes', location: 'Toutes', search: '' });
          $('#filterCategory').value = 'Toutes'; $('#filterLocation').value = 'Toutes'; $('#projectSearchInput').value = '';
          syncTabs(); render();
        });
        return;
      }
      if (view === 'list') {
        host.className = '';
        host.innerHTML = `
          <table class="p-table">
            <thead><tr><th>Réf.</th><th>Projet</th><th>Lieu</th><th>Domaine</th><th>Statut</th><th></th></tr></thead>
            <tbody>${list.map((p) => `
              <tr class="p-row" data-href="${projectUrl(p)}" tabindex="0" data-preview="${esc(p.coverImage || FALLBACK_IMG)}">
                <td>${esc(p._ref)}</td>
                <td><a class="p-row__title" href="${projectUrl(p)}" tabindex="-1">${esc(p.title)}</a></td>
                <td>${esc(p.location || 'Bénin')}</td>
                <td>${esc(p.category)}</td>
                <td>${statusHtml(p.status)}</td>
                <td>${ARROW}</td>
              </tr>`).join('')}
            </tbody>
          </table>`;
        return;
      }
      host.className = 'p-grid';
      const sizes = layoutClasses(list.length);
      host.innerHTML = list.map((p, i) => `
        <a class="p-card ${sizes[i]}" href="${projectUrl(p)}">
          <div class="p-card__img">
            <img src="${esc(p.coverImage || FALLBACK_IMG)}" alt="" loading="lazy">
            <span class="p-card__ref">${esc(p._ref)}</span>
            <span class="p-card__open" aria-hidden="true">${ARROW}</span>
          </div>
          <div class="p-card__meta">${statusHtml(p.status)}<span class="mono" style="color:var(--slate)">${esc(p.location || 'Bénin')}</span></div>
          <h3 class="p-card__title">${esc(p.title)}</h3>
          <p class="p-card__sub">${esc(p.category)}</p>
        </a>`).join('');
    }
    render();
  }

  function fillSelect(sel, allLabel, values) {
    const el = $(sel);
    const uniq = [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
    el.innerHTML = `<option value="Toutes">${esc(allLabel)}</option>` + uniq.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
  }

  // Rythme éditorial 7/5 · 4/4/4 · 5/7 ; la dernière rangée incomplète occupe toute la largeur.
  const SPANS = [7, 5, 4, 4, 4, 5, 7];
  function layoutClasses(n) {
    const spans = Array.from({ length: n }, (_, i) => SPANS[i % SPANS.length]);
    let rowStart = 0, sum = 0;
    spans.forEach((s, i) => {
      if (sum + s > 12) { rowStart = i; sum = 0; }
      sum += s;
      if (sum === 12) { rowStart = i + 1; sum = 0; }
    });
    const rest = n - rowStart;
    if (rest > 0) for (let i = rowStart; i < n; i++) spans[i] = 12 / rest;
    return spans.map((s) => (s === 4 ? '' : `w-${s}`));
  }

  /* --- Fiche projet --------------------------------------------------- */
  async function initProject() {
    const host = $('#projectPage');
    if (!host) return;
    const projects = await getProjects();
    const id = new URLSearchParams(location.search).get('id');
    const i = projects.findIndex((p) => String(p.id) === String(id));
    const p = projects[i];

    if (!p) {
      host.innerHTML = `
        <section class="sheet-head"><div class="wrap">
          <p class="crumbs"><a href="index.html">Accueil</a> / <a href="projets.html">03 Projets</a></p>
          <h1 class="sheet-head__title">Projet introuvable.</h1>
          <p class="lede">Ce projet a peut-être été retiré du registre.</p>
          <p style="margin-top:2rem"><a class="btn btn--navy" href="projets.html">Retour au registre ${ARROW}</a></p>
        </div></section>`;
      return;
    }

    document.title = `${p.title} — Projets — ARDI du Patrimoine`;
    const prev = projects[(i - 1 + projects.length) % projects.length];
    const next = projects[(i + 1) % projects.length];
    const specs = Array.isArray(p.specs) ? p.specs : [];
    const gallery = Array.isArray(p.gallery) ? p.gallery : [];

    host.innerHTML = `
      <section class="pj-head">
        <div class="wrap">
          <p class="crumbs"><a href="index.html">Accueil</a> / <a href="projets.html">03 Projets</a> / <span>${esc(p._ref)}</span></p>
          <div class="pj-head__grid">
            <h1 class="pj-head__title">${esc(p.title)}</h1>
            <p class="lede">${esc(p.shortDesc || '')}</p>
          </div>
          <dl class="pj-strip">
            <div><dt>Référence</dt><dd>${esc(p._ref)}</dd></div>
            <div><dt>Statut</dt><dd>${statusHtml(p.status)}</dd></div>
            <div><dt>Lieu</dt><dd>${esc(p.location || 'Bénin')}</dd></div>
            <div><dt>Domaine</dt><dd>${esc(p.category)}</dd></div>
            <div><dt>Maître d'ouvrage</dt><dd>${esc(p.client || 'Confidentiel')}</dd></div>
          </dl>
        </div>
      </section>

      <figure class="pj-cover reveal-mask"><img src="${esc(p.coverImage || FALLBACK_IMG)}" alt="${esc(p.title)}"></figure>

      <section class="section pj-body">
        <div class="wrap pj-body__grid">
          <div class="pj-body__text">
            <p class="sheet-label"><b>A</b> Description</p>
            <p class="pj-desc">${esc(p.fullDesc || p.shortDesc || '')}</p>
            ${p.results ? `<div class="result"><span class="mono">Résultat</span><p>${esc(p.results)}</p></div>` : ''}
          </div>
          ${specs.length ? `
          <aside class="spec-sheet pj-specs">
            <div class="spec-sheet__head"><span class="mono">B — Caractéristiques</span><span class="mono" style="color:var(--slate)">${esc(p._ref)}</span></div>
            <dl>${specs.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('')}</dl>
          </aside>` : ''}
        </div>
        ${gallery.length ? `
        <div class="wrap">
          <p class="sheet-label" style="margin:4rem 0 1.5rem"><b>C</b> Planches</p>
          <div class="plates plates--page">
            ${gallery.map((g, k) => `
              <figure class="reveal">
                <img src="${esc(g.url)}" alt="${esc(g.caption || p.title)}" loading="lazy">
                <figcaption><b>Pl. ${pad(k + 1)}</b> — ${esc(g.caption || '')}</figcaption>
              </figure>`).join('')}
          </div>
        </div>` : ''}
      </section>

      <section class="brief brief--compact">
        <div class="wrap brief__inner">
          <div>
            <p class="mono">Un projet comparable&nbsp;?</p>
            <h2>Parlons de votre ouvrage avec l'équipe qui a mené celui-ci.</h2>
          </div>
          <button class="btn btn--navy" data-quote data-subject="Projet comparable à : ${esc(p.title)}">Demander une étude ${ARROW}</button>
        </div>
      </section>

      <nav class="sheet-nav" aria-label="Projets voisins">
        <div class="wrap sheet-nav__inner">
          <a class="sheet-nav__link" href="${projectUrl(prev)}" data-preview="${esc(prev.coverImage || FALLBACK_IMG)}">
            <span class="mono">${ARROW_L} Projet précédent</span>
            <strong><em>${esc(prev._ref)}</em> ${esc(prev.title)}</strong>
          </a>
          <a class="sheet-nav__link sheet-nav__link--next" href="${projectUrl(next)}" data-preview="${esc(next.coverImage || FALLBACK_IMG)}">
            <span class="mono">Projet suivant ${ARROW}</span>
            <strong><em>${esc(next._ref)}</em> ${esc(next.title)}</strong>
          </a>
        </div>
      </nav>`;
    observeReveal($$('.reveal, .reveal-mask', host));
  }

  /* --- Journal -------------------------------------------------------- */
  const newsMeta = (n) => `<div class="post-meta"><b>${esc(n.category || 'Note')}</b><span>${esc(n.date || '')}</span><span>${esc(n.readTime || '')}</span></div>`;

  async function initJournal() {
    const host = $('#newsGrid');
    if (!host) return;
    const news = await getNews();
    $$('[data-count="news"]').forEach((el) => { el.textContent = pad(news.length); });
    if (!news.length) {
      host.innerHTML = '<p class="lede" style="grid-column:1/-1">Les prochaines notes de chantier arrivent bientôt.</p>';
      return;
    }
    const [lead, ...rest] = news;
    host.innerHTML = `
      <a class="post-lead reveal" href="${articleUrl(lead)}">
        <div class="post-lead__img"><img src="${esc(lead.image || FALLBACK_IMG)}" alt="" loading="lazy"></div>
        ${newsMeta(lead)}
        <h3>${esc(lead.title)}</h3>
        <p>${esc(lead.summary || '')}</p>
        <span class="link-arrow" style="margin-top:1.25rem">Lire la note ${ARROW}</span>
      </a>
      <div class="post-list">
        ${rest.map((n) => `
          <a class="post-item" href="${articleUrl(n)}" data-preview="${esc(n.image || FALLBACK_IMG)}">
            ${newsMeta(n)}
            <h4>${esc(n.title)}</h4>
            <p>${esc(n.summary || '')}</p>
          </a>`).join('')}
      </div>`;
    observeReveal($$('.reveal', host));
  }

  async function initArticle() {
    const host = $('#articlePage');
    if (!host) return;
    const news = await getNews();
    const id = new URLSearchParams(location.search).get('id');
    const i = news.findIndex((n) => String(n.id) === String(id));
    const n = news[i];
    if (!n) {
      host.innerHTML = `
        <section class="sheet-head"><div class="wrap">
          <p class="crumbs"><a href="index.html">Accueil</a> / <a href="journal.html">05 Journal</a></p>
          <h1 class="sheet-head__title">Note introuvable.</h1>
          <p style="margin-top:2rem"><a class="btn btn--navy" href="journal.html">Retour au journal ${ARROW}</a></p>
        </div></section>`;
      return;
    }
    document.title = `${n.title} — Journal — ARDI du Patrimoine`;
    const others = news.filter((x) => x !== n).slice(0, 2);
    host.innerHTML = `
      <article>
        <header class="ar-head">
          <div class="wrap ar-wrap">
            <p class="crumbs"><a href="index.html">Accueil</a> / <a href="journal.html">05 Journal</a></p>
            ${newsMeta(n)}
            <h1 class="ar-title">${esc(n.title)}</h1>
            ${n.summary ? `<p class="ar-lede">${esc(n.summary)}</p>` : ''}
          </div>
        </header>
        ${n.image ? `<figure class="pj-cover pj-cover--article reveal-mask"><img src="${esc(n.image)}" alt=""></figure>` : ''}
        <div class="wrap ar-wrap">
          <div class="article-body">${esc(n.content || n.summary || '')}</div>
          <div class="ar-sign">
            <span class="mono">Rédigé par le bureau d'études ARDI du Patrimoine</span>
            <button class="btn btn--navy btn--sm" data-quote data-subject="Question suite à la note : ${esc(n.title)}">Poser une question à un ingénieur ${ARROW}</button>
          </div>
        </div>
      </article>
      ${others.length ? `
      <section class="section ar-more">
        <div class="wrap">
          <p class="sheet-label"><b>05</b> À lire aussi</p>
          <div class="ar-more__grid">
            ${others.map((o) => `
              <a class="ar-card" href="${articleUrl(o)}">
                <div class="ar-card__img"><img src="${esc(o.image || FALLBACK_IMG)}" alt="" loading="lazy"></div>
                ${newsMeta(o)}
                <h3>${esc(o.title)}</h3>
              </a>`).join('')}
          </div>
        </div>
      </section>` : ''}`;
    observeReveal($$('.reveal-mask', host));
  }

  /* ==================================================================
     3. DÉMARRAGE
     ================================================================== */
  renderShell();
  renderSheetNav();
  initHeader();
  initMenu();
  initTransitions();
  initModals();
  initForms();
  initPreview();
  initServices();
  initReveal();

  (async () => {
    try { company = await ArdiAPI.getCompany(); applyCompany(company); } catch (e) { /* valeurs par défaut */ }
  })();

  ({
    accueil: initHome,
    projets: initRegistry,
    projet: initProject,
    journal: initJournal,
    article: initArticle,
  }[PAGE] || (() => {}))();
})();
