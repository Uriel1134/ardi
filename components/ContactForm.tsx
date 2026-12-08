'use client';

import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { ArrowRight, Upload } from './Icons';
import { useSite } from './site-context';
import { SERVICE_OPTIONS } from '@/lib/poles';
import { submitRequest, type QuoteRequest, type SubmitResult } from '@/lib/requests';

interface Props {
  variant: 'page' | 'dialog';
  /** Nature de la demande présélectionnée */
  service?: string;
  /** Contexte (ex. « Mission comparable à : … ») placé en tête de la description */
  subject?: string;
  /** Change à chaque ouverture du dialogue pour réinitialiser l'état « envoyé ». */
  resetKey?: number;
}

const DROP_DEFAULT = (
  <>
    <b>Joindre des plans, photographies ou documents techniques</b> — PDF, DWG, JPG, 20 Mo max.
  </>
);

export default function ContactForm({ variant, service, subject, resetKey }: Props) {
  const { toast } = useSite();
  const fileRef = useRef<HTMLInputElement>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ name: string; summary: string; result: SubmitResult } | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [over, setOver] = useState(false);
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

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setOver(false);
    const f = e.dataTransfer?.files?.[0];
    if (f && fileRef.current) {
      fileRef.current.files = e.dataTransfer.files;
      setFile(f);
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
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
      attachment: file?.name ?? null,
    };
    setSending(true);
    try {
      const result = await submitRequest(req);
      setDone({ name: req.name.split(' ')[0], summary: req.subject, result });
      form.reset();
      setFile(null);
      setMessage('');
    } catch {
      toast("L'envoi a échoué. Réessayez ou appelez-nous directement.", true);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    const stored = done.result.mode === 'stored';
    return (
      <div className="form-done is-on" role="status">
        <p className="mono">{stored ? 'Demande enregistrée' : 'Demande prête'}</p>
        <h3>
          {stored
            ? `Merci ${done.name}, notre équipe étudie votre demande.`
            : `Merci ${done.name}, il reste une étape : choisissez comment nous l'envoyer.`}
        </h3>
        <p>
          Votre demande «&nbsp;{done.summary}&nbsp;» est rédigée.{' '}
          {stored
            ? "Pour aller plus vite, vous pouvez aussi nous l'envoyer sur WhatsApp."
            : 'Elle s’ouvrira déjà remplie dans WhatsApp ou dans votre messagerie : il suffit de l’envoyer. Pensez à y joindre vos documents.'}
        </p>
        <div className="actions">
          <a className="btn btn--navy" target="_blank" rel="noopener" href={done.result.whatsappUrl}>
            Envoyer sur WhatsApp <ArrowRight />
          </a>
          <a className="btn btn--line" href={done.result.mailtoUrl}>
            Envoyer par e-mail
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
        {isPage ? (
          <div className="f f--full">
            <span className="mono" style={{ fontSize: '.7rem', color: 'var(--slate)' }}>Documents</span>
            <label
              className={`drop${over ? ' is-over' : ''}`}
              onDragEnter={(e) => { e.preventDefault(); setOver(true); }}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }}
              onDragLeave={() => setOver(false)}
              onDrop={onDrop}
            >
              <Upload />
              <span>
                {file ? (
                  <>
                    <b>{file.name}</b> — {(file.size / 1048576).toFixed(1).replace('.', ',')} Mo
                  </>
                ) : (
                  DROP_DEFAULT
                )}
              </span>
              <input ref={fileRef} type="file" name="attachment" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            </label>
          </div>
        ) : null}
      </div>
      <div className="form-foot">
        <small>
          Vos informations servent uniquement à traiter votre demande.{' '}
          <a href="/mentions-legales#donnees" style={{ textDecoration: 'underline' }}>Confidentialité</a>
        </small>
        <button type="submit" className="btn btn--gold" disabled={sending}>
          {sending ? 'Préparation…' : isPage ? 'Envoyer ma demande' : 'Envoyer'} {!sending && <ArrowRight />}
        </button>
      </div>
    </form>
  );
}
