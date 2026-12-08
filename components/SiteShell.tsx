'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import TLink from './TLink';
import ContactForm from './ContactForm';
import { ArrowRight, Close, WhatsApp } from './Icons';
import { SiteContext, type QuoteOptions, type SiteContextValue } from './site-context';
import { HOME_SHEET, SHEETS, SHEET_COUNT, company, pad, poleHref, sheetForPath, telHref, waNumber } from '@/lib/site';
import { POLES } from '@/lib/poles';

const NAV = [HOME_SHEET, ...SHEETS];

export default function SiteShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || '/';
  const current = sheetForPath(pathname);

  /* ---------------- Transition « changement de planche » ---------------- */
  const [pt, setPt] = useState<'idle' | 'leaving' | 'entering'>('idle');
  const [ptLabel, setPtLabel] = useState({ n: '', title: '' });
  const ptRef = useRef(pt);
  ptRef.current = pt;
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const go = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      const samePage = url.pathname.replace(/\/+$/, '') === window.location.pathname.replace(/\/+$/, '');
      if (samePage || reduceMotion.current || ptRef.current !== 'idle') {
        router.push(href);
        return;
      }
      const target = sheetForPath(url.pathname);
      setPtLabel({ n: target.n, title: target.title });
      setPt('leaving');
      window.setTimeout(() => router.push(href), 560);
      // Filet de sécurité : ne jamais laisser le rideau bloqué
      window.setTimeout(() => setPt((s) => (s === 'leaving' ? 'entering' : s)), 4000);
    },
    [router],
  );

  // La nouvelle page est affichée : le rideau se retire vers le haut
  useEffect(() => {
    if (ptRef.current !== 'leaving') return;
    setPt('entering');
    const t = window.setTimeout(() => setPt('idle'), 850);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (pt === 'entering') {
      const t = window.setTimeout(() => setPt('idle'), 850);
      return () => window.clearTimeout(t);
    }
  }, [pt]);

  /* ---------------- En-tête : état collé + progression ---------------- */
  const [stuck, setStuck] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setStuck(y > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barRef.current?.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : '0');
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  /* ---------------- Menu mobile ---------------- */
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [pathname]);

  /* ---------------- Dialogue devis ---------------- */
  const [quote, setQuote] = useState<{ open: boolean; service?: string; subject?: string; key: number }>({ open: false, key: 0 });
  const lastFocus = useRef<HTMLElement | null>(null);
  const openQuote = useCallback((o?: QuoteOptions) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setMenuOpen(false);
    setQuote((q) => ({ open: true, service: o?.service, subject: o?.subject, key: q.key + 1 }));
    window.setTimeout(() => document.getElementById('dialog-name')?.focus({ preventScroll: true }), 150);
  }, []);
  const closeQuote = useCallback(() => {
    setQuote((q) => ({ ...q, open: false }));
    lastFocus.current?.focus?.({ preventScroll: true });
  }, []);

  /* ---------------- Notifications ---------------- */
  const [toastState, setToast] = useState<{ msg: string; err: boolean; on: boolean }>({ msg: '', err: false, on: false });
  const toastTimer = useRef<number | undefined>(undefined);
  const toast = useCallback((msg: string, err = false) => {
    setToast({ msg, err, on: true });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast((t) => ({ ...t, on: false })), 4200);
  }, []);

  /* ---------------- Verrouillage du défilement & Échap ---------------- */
  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen || quote.open);
    document.body.classList.toggle('menu-open', menuOpen);
  }, [menuOpen, quote.open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      if (quote.open) closeQuote();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [quote.open, closeQuote]);

  /* ---------------- Apparitions au défilement ---------------- */
  useEffect(() => {
    const sel = '.reveal:not(.is-in), .reveal-mask:not(.is-in)';
    if (reduceMotion.current || !('IntersectionObserver' in window)) {
      const showAll = () => document.querySelectorAll(sel).forEach((el) => el.classList.add('is-in'));
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          const siblings = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains('reveal'));
          el.style.transitionDelay = `${Math.min(Math.max(siblings.indexOf(el), 0), 5) * 70}ms`;
          el.classList.add('is-in');
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const scan = () => document.querySelectorAll(sel).forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  /* ---------------- Aperçu image qui suit le curseur ([data-preview]) ---------------- */
  const previewRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = previewRef.current;
    if (!box || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || reduceMotion.current) return;
    const img = box.querySelector('img')!;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      box.style.transform = `translate(${x}px, ${y}px) rotate(${(tx - x) * 0.03}deg)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const hide = () => box.classList.remove('is-on');
    const target = (e: Event) => (e.target as Element | null)?.closest?.('[data-preview]') as HTMLElement | null;
    const over = (e: PointerEvent) => {
      const el = target(e);
      if (!el || window.innerWidth < 1024 || el.closest('.is-open')) return;
      if (img.getAttribute('src') !== el.dataset.preview) img.src = el.dataset.preview || '';
      if (!box.classList.contains('is-on')) { tx = x = e.clientX + 28; ty = y = e.clientY - 110; }
      box.classList.add('is-on');
    };
    const move = (e: PointerEvent) => {
      const el = target(e);
      if (!el || el.closest('.is-open')) return hide();
      tx = e.clientX + 28; ty = e.clientY - 110;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    document.addEventListener('pointerover', over);
    document.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', hide, { passive: true });
    return () => {
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', hide);
    };
  }, []);
  useEffect(() => previewRef.current?.classList.remove('is-on'), [pathname]);

  /* ---------------- Date du cartouche (côté navigateur) ---------------- */
  const [today, setToday] = useState('');
  useEffect(() => {
    const d = new Date();
    setToday(`${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`);
  }, []);

  const ctx = useMemo<SiteContextValue>(() => ({ go, openQuote, closeQuote, toast }), [go, openQuote, closeQuote, toast]);
  const phone0 = company.phones[0];
  const waHref = `https://wa.me/${waNumber()}?text=${encodeURIComponent("Bonjour ARDI du Patrimoine, je souhaite échanger au sujet d'un projet.")}`;

  return (
    <SiteContext.Provider value={ctx}>
      <a className="sr-only" href="#main">Aller au contenu</a>

      {/* ============ EN-TÊTE ============ */}
      <header className={`header${stuck ? ' is-stuck' : ''}`} id="header">
        <div className="wrap header__inner">
          <TLink href="/" className="header__logo" aria-label="ARDI du Patrimoine — accueil">
            <img src="/images/logo-color-mark.png" alt="ARDI du Patrimoine" width={900} height={179} />
          </TLink>
          <nav className="header__nav" aria-label="Navigation principale">
            <ul>
              {NAV.map((s) => (
                <li key={s.id}>
                  <TLink href={s.href} className={s.id === current.id ? 'is-active' : ''} aria-current={s.id === current.id ? 'page' : undefined}>
                    {s.title}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header__actions">
            <button type="button" className="btn btn--navy btn--sm" onClick={() => openQuote()}>
              Demander une prestation <ArrowRight />
            </button>
            <button
              type="button"
              className="burger"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              aria-controls="menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span /><span />
            </button>
          </div>
        </div>
        <div className="header__progress" ref={barRef} aria-hidden="true" />
      </header>

      <div className="menu" id="menu" aria-hidden={!menuOpen}>
        <ol>
          {NAV.map((s) => (
            <li key={s.id}><TLink href={s.href}>{s.title}</TLink></li>
          ))}
        </ol>
        <div className="menu__foot">
          <a href={telHref(phone0)}>{company.phones.join(' · ')}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <button type="button" className="btn btn--gold btn--block" onClick={() => openQuote()}>
            Demander une prestation <ArrowRight />
          </button>
        </div>
      </div>

      <main id="main">{children}</main>

      {/* ============ PIED DE PAGE « CARTOUCHE » ============ */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <p className="footer__claim">La précision technique, la rigueur et l&apos;expertise <span>au service de la durabilité des ouvrages.</span></p>
            <div>
              <h4>Planches</h4>
              <ul className="footer__links">
                {NAV.map((s) => (
                  <li key={s.id}><TLink href={s.href}>{s.n} — {s.title}</TLink></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Pôles</h4>
              <ul className="footer__links">
                {POLES.map((p) => (
                  <li key={p.id}><TLink href={poleHref(p.slug)}>{p.code} — {p.short}</TLink></li>
                ))}
                <li><TLink href="/moyens">Moyens techniques</TLink></li>
              </ul>
            </div>
          </div>
          <div className="cartouche">
            <div className="cartouche__logo"><img src="/images/logo-white-mark.png" alt="ARDI du Patrimoine" loading="lazy" /></div>
            <dl><dt>Maître d&apos;ouvrage</dt><dd>Vous</dd></dl>
            <dl><dt>Objet</dt><dd>Vos ouvrages</dd></dl>
            <dl><dt>Planche</dt><dd>{current.title}</dd></dl>
            <dl className="cartouche__last"><dt>Indice</dt><dd>A</dd></dl>
            <dl className="cartouche__wide bottom"><dt>Siège</dt><dd>{company.address}</dd></dl>
            <dl className="bottom"><dt>Téléphone</dt><dd><a href={telHref(phone0)}>{phone0}</a></dd></dl>
            <dl className="bottom cartouche__last"><dt>Date · Feuille</dt><dd>{today || '—'} · {current.n}/{SHEET_COUNT}</dd></dl>
          </div>
          <div className="footer__legal">
            <span>© {new Date().getFullYear()} ARDI du Patrimoine — Ingénierie · Expertise · Conseil</span>
            <span>
              <a href={`mailto:${company.email}`}>{company.email}</a> · <TLink href="/mentions-legales">Mentions légales &amp; confidentialité</TLink>
            </span>
          </div>
        </div>
      </footer>

      <a href={waHref} className="wa" target="_blank" rel="noopener">
        <WhatsApp /><i aria-hidden="true" /><span>WhatsApp</span>
      </a>

      {/* ============ DIALOGUE « DEMANDER UNE PRESTATION » ============ */}
      <div
        className={`overlay${quote.open ? ' is-open' : ''}`}
        aria-hidden={!quote.open}
        onClick={(e) => { if (e.target === e.currentTarget) closeQuote(); }}
      >
        <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="quoteTitle">
          <div className="dialog__head">
            <div>
              <p className="mono" style={{ color: 'var(--gold-deep)' }}>Sans engagement · Réponse sous 24 h</p>
              <h2 id="quoteTitle">Demander une prestation</h2>
            </div>
            <button type="button" className="close" aria-label="Fermer" onClick={closeQuote}><i><Close /></i></button>
          </div>
          <p>Présentez-nous votre besoin : notre équipe l&apos;étudie et vous oriente vers la prestation adaptée.</p>
          <ContactForm variant="dialog" service={quote.service} subject={quote.subject ?? ''} resetKey={quote.key} />
        </div>
      </div>

      <div className={`toast${toastState.on ? ' is-on' : ''}${toastState.err ? ' is-error' : ''}`} role="status" aria-live="polite">
        {toastState.msg}
      </div>
      <div className="preview" ref={previewRef} aria-hidden="true"><img alt="" /></div>
      <div className={`pt${pt === 'leaving' ? ' is-leaving' : ''}${pt === 'entering' ? ' is-entering' : ''}`} aria-hidden="true">
        <div className="pt__panel">
          <span className="pt__n">PL. {ptLabel.n}</span>
          <span className="pt__t">{ptLabel.title}</span>
          <span className="pt__line" />
        </div>
      </div>
    </SiteContext.Provider>
  );
}
