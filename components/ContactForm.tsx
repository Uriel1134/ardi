'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight } from './Icons';
import { useSite } from './site-context';
import { SERVICE_OPTIONS } from '@/lib/poles';
import { whatsappRequestUrl, type QuoteRequest } from '@/lib/requests';

interface Props {
  variant: 'page' | 'dialog';
  /** Nature de la demande présélectionnée */
  service?: string;
  /** Contexte (ex. « Mission comparable à : … ») placé en tête de la description */
  subject?: string;
  /** Change à chaque ouverture du dialogue pour réinitialiser l'état « envoyé ». */
  resetKey?: number;
}

export default function ContactForm({ variant, service, subject, resetKey }: Props) {
  const { toast } = useSite();
  const [done, setDone] = useState<{ name: string; summary: string; url: string } | null>(null);
  const [serviceValue, setServiceValue] = useState(service || SERVICE_OPTIONS[0].value);
  const [message, setMessage] = useState('');

  // Pré-remplissage (pôle, référence, article, ou ?objet= dans l'adresse)
  useEffect(() => {
    setDone(null);
    if (service) setServiceValue(service);
    let context = subject || '';
    if (variant === 'page') {
      const q = new URLSearchParams(window.location.search);
      const s = q.get('service');
      if (s && SERVICE_OPTIONS.some((o) => o.value === s)) setServiceValue(s);
      context = q.get('objet') || context;
    }
    setMessage(context ? `${context}\n\n` : '');
  }, [service, subject, resetKey, variant]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const bad = form.querySelector<HTMLInputElement>(':invalid');
      toast(bad?.type === 'email' ? "Vérifiez l'adresse électronique." : "Merci de compléter les champs marqués d'un astérisque.", true);
      bad?.focus();
      return;
    }
    const fd = new FormData(form);
    const location = String(fd.get('location') || '');
    const req: QuoteRequest = {
      name: String(fd.get('name') || ''),
      company: String(fd.get('company') || ''),
      phone: String(fd.get('phone') || ''),
      email: String(fd.get('email') || ''),
      location,
      service: serviceValue,
      subject: `${serviceValue} — ${location}`,
      message: message.trim(),
    };
    const url = whatsappRequestUrl(req);
    // Ouverture directe de WhatsApp, dans le geste du clic (sinon le navigateur la bloque).
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    setDone({ name: req.name.split(' ')[0], summary: req.subject, url });
    form.reset();
    setMessage('');
  }

  if (done) {
    return (
      <div className="form-done is-on" role="status">
        <p className="mono">Dernière étape dans WhatsApp</p>
        <h3>Merci {done.name}, appuyez sur « envoyer » dans WhatsApp.</h3>
        <p>
          Votre demande «&nbsp;{done.summary}&nbsp;» est déjà écrite dans la conversation avec ARDI du Patrimoine.
          Vous pouvez y joindre vos plans, photographies ou documents. Si WhatsApp ne s’est pas ouvert, utilisez le bouton
          ci-dessous.
        </p>
        <div className="actions">
          <a className="btn btn--navy" target="_blank" rel="noopener" href={done.url}>
            Ouvrir WhatsApp <ArrowRight />
          </a>
          <button type="button" className="link-arrow" onClick={() => setDone(null)}>
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  const id = (s: string) => `${variant}-${s}`;
  const isPage = variant === 'page';

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        {isPage ? (
          <fieldset className="f f--full">
            <legend>Nature de la demande *</legend>
            <div className="chips">
              {SERVICE_OPTIONS.map((o) => (
                <label className="chip" key={o.value}>
                  <input type="radio" name="service" value={o.value} checked={serviceValue === o.value} onChange={() => setServiceValue(o.value)} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        <div className="f">
          <label htmlFor={id('name')}>Nom et prénom *</label>
          <input id={id('name')} type="text" name="name" required autoComplete="name" />
        </div>
        <div className="f">
          <label htmlFor={id('company')}>Organisation ou entreprise</label>
          <input id={id('company')} type="text" name="company" autoComplete="organization" placeholder="Facultatif" />
        </div>
        <div className="f">
          <label htmlFor={id('phone')}>Téléphone / WhatsApp *</label>
          <input id={id('phone')} type="tel" name="phone" required autoComplete="tel" placeholder="+229" />
        </div>
        <div className="f">
          <label htmlFor={id('email')}>Adresse électronique *</label>
          <input id={id('email')} type="email" name="email" required autoComplete="email" />
        </div>
        <div className={isPage ? 'f f--full' : 'f'}>
          <label htmlFor={id('location')}>Localisation du projet *</label>
          <input id={id('location')} type="text" name="location" required placeholder="Commune, quartier" />
        </div>
        {!isPage ? (
          <div className="f">
            <label htmlFor={id('service')}>Nature de la demande *</label>
            <select id={id('service')} name="service" required value={serviceValue} onChange={(e) => setServiceValue(e.target.value)}>
              {SERVICE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.value}</option>
              ))}
            </select>
          </div>
        ) : null}
        <div className="f f--full">
          <label htmlFor={id('message')}>Description détaillée du besoin *</label>
          <textarea
            id={id('message')}
            name="message"
            required
            rows={isPage ? 5 : 3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Nature de l’ouvrage, désordres constatés, étape du projet, délai souhaité…"
          />
        </div>
      </div>
      <div className="form-foot">
        <small>
          Votre demande s’ouvre dans WhatsApp, prête à être envoyée : vous pourrez y joindre vos documents.{' '}
          <a href="/mentions-legales#donnees" style={{ textDecoration: 'underline' }}>Confidentialité</a>
        </small>
        <button type="submit" className="btn btn--gold">
          {isPage ? 'Envoyer ma demande sur WhatsApp' : 'Envoyer sur WhatsApp'} <ArrowRight />
        </button>
      </div>
    </form>
  );
}
