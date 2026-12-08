import { useCallback, useEffect, useRef, useState } from 'react';
import { CONTACT, EMPLOYER, REFEREE } from '../data/site';
import { IconCheck, IconCopy, IconDownload, IconMail, IconWhatsApp } from './Icons';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  const copy = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT.email);
        setCopied(true);
      } else {
        window.location.href = `mailto:${CONTACT.email}`;
      }
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }

    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="cta neu reveal">
          <span className="eyebrow">
            <i />
            06 — Contact
          </span>
          <h2 id="contact-heading">Got something in mind?</h2>
          <p className="sec-sub cta-sub">
            Call or message me below. If you want to verify the school work, there's a referee
            contact at the end of this page.
          </p>

          <div className="cta-actions">
            <a className="btn btn-wa" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp />
              WhatsApp
            </a>
            <a className="btn btn-ghost" href={`mailto:${CONTACT.email}`}>
              <IconMail />
              Email
            </a>
            <button className="btn btn-ghost" type="button" onClick={copy}>
              {copied ? <IconCheck /> : <IconCopy />}
              <span>{copied ? 'Copied' : 'Copy email'}</span>
            </button>
            <a className="btn btn-ghost" href={CONTACT.cv} download>
              <IconDownload />
              Download CV
            </a>
          </div>

          <div className="contact-lines">
            <a href={CONTACT.tel}>
              <span className="mono">CALL</span>
              {CONTACT.phone}
            </a>
            <span className="sep" aria-hidden="true" />
            <a href={`mailto:${CONTACT.email}`}>
              <span className="mono">MAIL</span>
              {CONTACT.email}
            </a>
            <span className="sep" aria-hidden="true" />
            <span>
              <span className="mono">BASED</span>
              {CONTACT.location}
            </span>
          </div>

          <div className="referee neu-in">
            <div className="referee-head">
              <span className="mono">REFEREE</span>
              <span className="chip chip-blue">
                <span className="live-dot" />
                {EMPLOYER.name}
              </span>
            </div>

            <div className="referee-body">
              <div className="referee-who">
                <b>{REFEREE.name}</b>
                <span>
                  {REFEREE.role} ·{' '}
                  <a href={EMPLOYER.href} target="_blank" rel="noopener noreferrer">
                    {EMPLOYER.name}
                  </a>{' '}
                  · {EMPLOYER.place}
                </span>
              </div>
              <a className="referee-tel" href={REFEREE.tel}>
                <span className="mono">CALL</span>
                {REFEREE.phone}
              </a>
            </div>

            <p className="referee-note">
              Supervisor at Tamnet Systems during my industrial attachment. Available to confirm the
              school systems and my work there.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
