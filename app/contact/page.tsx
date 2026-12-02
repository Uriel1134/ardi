import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import ContactForm from '@/components/ContactForm';
import { company, telHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    "Contactez ARDI du Patrimoine à Sékandji (Bénin) : demande d'étude, de devis ou d'expertise. Réponse sous 24 heures ouvrées.",
};

export default function ContactPage() {
  return (
    <>
      <SheetHead
        n="06"
        title={<>Parlons <em>de votre ouvrage.</em></>}
        lede="Décrivez votre besoin, joignez vos plans ou quelques photos. Un ingénieur revient vers vous sous 24 heures ouvrées."
        strip={[
          { label: 'Délai de réponse', value: '24 h ouvrées' },
          { label: 'Semaine', value: '08h00 – 18h30' },
          { label: 'Samedi', value: '09h00 – 14h00' },
          { label: 'Devis', value: 'Sans engagement' },
        ]}
      />

      <section className="section contact contact-page">
        <div className="wrap">
          <div className="contact__grid">
            <aside className="contact__info on-dark">
              <dl>
                <div className="c-line c-line--big">
                  <dt>Téléphone</dt>
                  <dd>
                    {company.phones.map((ph) => (
                      <a key={ph} href={telHref(ph)} style={{ display: 'block' }}>{ph}</a>
                    ))}
                  </dd>
                </div>
              </dl>
              <dl>
                <div className="c-line">
                  <dt>Courriel</dt>
                  <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
                </div>
              </dl>
              <dl>
                <div className="c-line">
                  <dt>Siège</dt>
                  <dd>{company.address}</dd>
                </div>
              </dl>
              <dl>
                <div className="c-line">
                  <dt>Horaires</dt>
                  <dd>Lun. – Ven. 08h00 – 18h30<br />Sam. 09h00 – 14h00</dd>
                </div>
              </dl>
              <div className="contact__map">
                <iframe
                  title="Plan d'accès — Sékandji"
                  src="https://maps.google.com/maps?q=S%C3%A9kandji%2C%20Benin&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </aside>

            <div className="contact__form">
              <ContactForm variant="page" />
            </div>
          </div>
        </div>
      </section>

      <div style={{ marginTop: 'clamp(4rem,8vw,6rem)' }}>
        <SheetNav current="contact" />
      </div>
    </>
  );
}
