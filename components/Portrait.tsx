/**
 * Portrait photographique d'un membre de l'équipe, cadré en 3:4,
 * avec l'étiquette de code (DG, D.01…) reprise des anciens avatars.
 */
import type { Person } from '@/lib/poles';

export default function Portrait({ person, code, className = '' }: { person: Person; code: string; className?: string }) {
  return (
    <div className={`portrait ${className}`}>
      <img src={person.photo} alt={`${person.name}, ${person.role}`} loading="lazy" width={600} height={800} />
      <span className="portrait__code">{code}</span>
    </div>
  );
}
