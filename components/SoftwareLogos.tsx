import { SOFTWARE } from '@/lib/poles';

/** Logos des logiciels techniques, en tuiles claires (lisibles sur fond clair comme sur fond sombre). */
export default function SoftwareLogos({ className = '' }: { className?: string }) {
  return (
    <ul className={`softlogos ${className}`.trim()}>
      {SOFTWARE.map((s) => (
        <li className="softlogos__item reveal" key={s.name} title={s.name}>
          {s.logo ? (
            <img src={s.logo} alt={s.name} loading="lazy" decoding="async" />
          ) : (
            <span className="softlogos__lockup">
              {s.vendor && <img className="softlogos__vendor" src={s.vendor} alt="Autodesk" loading="lazy" decoding="async" />}
              <span className="softlogos__name">{s.name}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
