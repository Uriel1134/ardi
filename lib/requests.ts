import { company, waNumber } from './site';

export interface QuoteRequest {
  name: string;
  company?: string;
  phone: string;
  email: string;
  service: string;
  subject: string;
  message: string;
  attachment?: string | null;
}

export interface SubmitResult {
  /** 'stored' : la demande est enregistrée (Supabase). 'manual' : le visiteur doit l'envoyer lui-même. */
  mode: 'stored' | 'manual';
  whatsappUrl: string;
  mailtoUrl: string;
}

/** Texte lisible de la demande, réutilisé pour WhatsApp et l'e-mail. */
export function formatRequest(r: QuoteRequest): string {
  return [
    `Bonjour ARDI du Patrimoine,`,
    ``,
    `Objet : ${r.subject}`,
    `Domaine : ${r.service}`,
    ``,
    r.message,
    ``,
    `${r.name}${r.company ? ` (${r.company})` : ''}`,
    `${r.phone} · ${r.email}`,
    r.attachment ? `Pièce jointe à transmettre : ${r.attachment}` : '',
  ]
    .filter((l, i, a) => !(l === '' && a[i - 1] === ''))
    .join('\n')
    .trim();
}

/**
 * Envoi d'une demande d'étude.
 *
 * Premier déploiement (site statique) : aucune base n'est branchée, on prépare
 * l'envoi par WhatsApp ou par e-mail.
 * Étape suivante : insérer la demande dans une table Supabase `requests`
 * (clé publique + politique RLS « insert only »), puis renvoyer `mode: 'stored'`.
 */
export async function submitRequest(r: QuoteRequest): Promise<SubmitResult> {
  const text = formatRequest(r);
  return {
    mode: 'manual',
    whatsappUrl: `https://wa.me/${waNumber()}?text=${encodeURIComponent(text)}`,
    mailtoUrl: `mailto:${company.email}?subject=${encodeURIComponent(`Demande d'étude — ${r.subject}`)}&body=${encodeURIComponent(text)}`,
  };
}
