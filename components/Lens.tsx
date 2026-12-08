'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

const IMG = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
const W = 24.6; // cotes affichées (m)
const H = 13.85;

/** Loupe « du plan à l'ouvrage » : la photo s'affiche en plan, le curseur révèle le bâtiment réel. */
export default function Lens() {
  const ref = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const lens = ref.current;
    const coords = coordsRef.current;
    if (!lens || !coords) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hovering = false, visible = true, t0 = performance.now(), raf = 0;

    const place = (x: number, y: number) => {
      const r = lens.getBoundingClientRect();
      lens.style.setProperty('--x', `${x}px`);
      lens.style.setProperty('--y', `${y}px`);
      coords.textContent = `X ${((x / r.width) * W).toFixed(2).replace('.', ',')} · Y ${((1 - y / r.height) * H).toFixed(2).replace('.', ',')}`;
    };
    const radius = () => Math.round(Math.min(lens.clientWidth, lens.clientHeight) * 0.26);

    const enter = () => { hovering = true; lens.style.setProperty('--r', `${radius() * 0.75}px`); };
    const move = (e: PointerEvent) => { const r = lens.getBoundingClientRect(); place(e.clientX - r.left, e.clientY - r.top); };
    const leave = () => { hovering = false; t0 = performance.now(); lens.style.setProperty('--r', `${radius()}px`); };
    lens.addEventListener('pointerenter', enter);
    lens.addEventListener('pointermove', move);
    lens.addEventListener('pointerleave', leave);

    if (reduce) {
      lens.style.setProperty('--r', `${radius()}px`);
      place(lens.clientWidth * 0.55, lens.clientHeight * 0.45);
    } else {
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
      io.observe(lens);
      lens.style.setProperty('--r', '0px');
      const t = window.setTimeout(() => lens.style.setProperty('--r', `${radius()}px`), 700);
      // Dérive lente quand personne ne pilote la loupe
      const loop = (now: number) => {
        if (!hovering && visible) {
          const s = (now - t0) / 1000;
          place(lens.clientWidth * (0.5 + 0.28 * Math.sin(s * 0.35)), lens.clientHeight * (0.48 + 0.24 * Math.sin(s * 0.52 + 1)));
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => {
        cancelAnimationFrame(raf); window.clearTimeout(t); io.disconnect();
        lens.removeEventListener('pointerenter', enter);
        lens.removeEventListener('pointermove', move);
        lens.removeEventListener('pointerleave', leave);
      };
    }
    return () => {
      lens.removeEventListener('pointerenter', enter);
      lens.removeEventListener('pointermove', move);
      lens.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <figure className="hero__figure">
      <div className="dim dim--h" aria-hidden="true"><span>24,60</span></div>
      <div className="dim dim--v" aria-hidden="true"><span>13,85</span></div>
      <div className="lens" ref={ref} role="img" aria-label="Résidence R+3, Haie Vive : vue en plan et vue réelle de l'ouvrage" style={{ '--x': '50%', '--y': '50%' } as CSSProperties}>
        <img className="lens__plan" src={IMG} alt="" />
        <div className="lens__grid" />
        <img className="lens__real" src={IMG} alt="" />
        <div className="lens__ring" aria-hidden="true" />
        <span className="lens__tag">Du plan à l&apos;ouvrage</span>
        <span className="lens__coords" ref={coordsRef}>X 000 · Y 000</span>
      </div>
      <figcaption>
        <span><b>Fig. 01</b> — Résidence R+3, Haie Vive · études de structure</span>
        <span>Survolez l&apos;image</span>
      </figcaption>
    </figure>
  );
}
