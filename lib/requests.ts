import { waNumber } from './site';

export interface QuoteRequest {
  name: string;
  /** Organisation ou entreprise */
  company?: string;
  /** Téléphone / WhatsApp */
  phone: string;
  email: string;
  /** Localisation du projet */
  location: string;
  /** Nature de la demande */
  service: string;
  /** Résumé court (généré : nature + localisation) */
  subject: string;
  message: string;
}

/** Texte de la demande, tel qu'il apparaît dans WhatsApp. */
export function formatRequest(r: QuoteRequest): string {
  return [
    `Bonjour ARDI du Patrimoine,`,
    ``,
    `*Nature de la demande :* ${r.service}`,
    `*Localisation du projet :* ${r.location}`,
    ``,
    r.message,
    ``,
    `${r.name}${r.company ? ` (${r.company})` : ''}`,
    `${r.phone} · ${r.email}`,
  ]
    .filter((l, i, a) => !(l === '' && a[i - 1] === ''))
    .join('\n')
    .trim();
}

/**
 * Lien WhatsApp vers le numéro d'ARDI, message pré-rempli.
 * Les demandes du site sont transmises uniquement par WhatsApp : le visiteur
 * n'a plus qu'à appuyer sur « envoyer » (et peut y joindre ses documents).
 */
export function whatsappRequestUrl(r: QuoteRequest): string {
  return `https://wa.me/${waNumber()}?text=${encodeURIComponent(formatRequest(r))}`;
}
