import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import ContactForm from '@/components/ContactForm';
import { company, sheet, telHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact — demande d’étude, de contrôle ou d’expertise',
  description:
    "Contactez ARDI du Patrimoine à Sékandji (Bénin) : études techniques, contrôle et supervision des travaux, expertise bâtiment et diagnostic structurel.",
};

export default function ContactPage() {
  return (
    <>
      <SheetHead
        n={sheet('contact').n}
        title={<>Présentez-nous <em>votre besoin.</em></>}
        lede="Vous avez un projet de construction, un bâtiment à inspecter, un ouvrage à diagnostiquer ou un besoin d'assistance technique ? Notre équipe étudiera votre demande et vous orientera vers la prestation adaptée."
        strip={[
          { label: 'Téléphone / WhatsApp', value: company.phones[0] },
          { label: 'Semaine', value: company.hours.week },
          { label: 'Samedi', value: company.hours.saturday },
          { label: 'Demande', value: 'Sans engagement' },
        ]}
      />

      <section className="section contact contact-page">
        <div className="wrap">
          <div className="contact__grid">
            <aside className="contact__info on-dark">
              <dl>
                <div className="c-line c-line--big">
                  <dt>Téléphone / WhatsApp</dt>
                  <dd>
                    {company.phones.map((ph) => (
                      <a key={ph} href={telHref(ph)} style={{ display: 'block' }}>{ph}</a>
                    ))}
                  </dd>
                </div>
              </dl>
              <dl>
                <div className="c-line">
                  <dt>Adresse électronique</dt>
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
                  <dd>Lun. – Ven. {company.hours.week}<br />Sam. {company.hours.saturday}</dd>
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
