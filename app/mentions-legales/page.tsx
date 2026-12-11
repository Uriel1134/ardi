import type { Metadata } from 'next';
import TLink from '@/components/TLink';
import { company, telHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Mentions légales et confidentialité',
  description: 'Mentions légales du site ARDI du Patrimoine et informations relatives à la protection des données personnelles.',
  robots: { index: true, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <header className="ar-head">
        <div className="wrap ar-wrap">
          <p className="crumbs"><TLink href="/">Accueil</TLink> / Mentions légales</p>
          <h1 className="ar-title">Mentions légales et confidentialité</h1>
          <p className="ar-lede">Informations sur l&apos;éditeur du site et sur le traitement des données transmises par le formulaire de contact.</p>
        </div>
      </header>

      <div className="wrap ar-wrap legal">
        <section>
          <h2>Éditeur du site</h2>
          <dl className="legal__dl">
            <div><dt>Raison sociale</dt><dd>{company.name}</dd></div>
            <div><dt>Activité</dt><dd>{company.baseline}</dd></div>
            <div><dt>Siège</dt><dd>{company.address}</dd></div>
            <div><dt>Téléphone</dt><dd>{company.phones.map((p, i) => <span key={p}>{i ? ' · ' : ''}<a href={telHref(p)}>{p}</a></span>)}</dd></div>
            <div><dt>Adresse électronique</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
          </dl>
        </section>

        <section>
          <h2>Hébergement</h2>
          <p>
            Le site est hébergé par Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis
            (service Cloudflare Pages).
          </p>
        </section>

        <section>
          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, logos, plans, illustrations et éléments graphiques du site sont la propriété d&apos;ARDI du Patrimoine,
            sauf mention contraire. Toute reproduction sans autorisation préalable est interdite. Certaines photographies
            d&apos;illustration proviennent de banques d&apos;images libres de droits.
          </p>
        </section>

        <section id="donnees">
          <h2>Données personnelles</h2>
          <p>
            Les informations saisies dans le formulaire de contact (nom, organisation, téléphone, adresse électronique,
            localisation du projet, description du besoin et documents joints) servent uniquement à étudier votre demande et à
            vous répondre. Elles ne sont ni vendues ni cédées à des tiers.
          </p>
          <p>
            Le formulaire prépare votre message et l&apos;ouvre dans WhatsApp : c&apos;est vous qui l&apos;envoyez à ARDI du
            Patrimoine. Le site ne conserve aucune donnée. Les conditions de WhatsApp s&apos;appliquent à la transmission.
          </p>
          <p>
            Vous pouvez demander à consulter, corriger ou supprimer les informations vous concernant en écrivant à{' '}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </section>

        <section>
          <h2>Cookies et stockage local</h2>
          <p>
            Le site n&apos;utilise pas de cookies publicitaires ni de traceurs de mesure d&apos;audience. Seule votre préférence
            d&apos;affichage du registre des références (grille ou liste) peut être mémorisée dans votre navigateur.
          </p>
        </section>

        <section>
          <h2>Références et illustrations</h2>
          <p>
            Les références présentées précisent la nature de la mission confiée à ARDI du Patrimoine (études, contrôle,
            expertise ou investigations). Les noms des maîtres d&apos;ouvrage ne sont publiés qu&apos;avec leur autorisation.
          </p>
        </section>
      </div>
    </>
  );
}
