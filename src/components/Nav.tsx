import { useEffect, useState } from 'react';
import { CONTACT, NAV_ITEMS } from '../data/site';
import { useActiveSection, useScrolled } from '../hooks/useActiveSection';
import { IconMenu, IconClose, IconPhone } from './Icons';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const scrolled = useScrolled(10);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('scroll', close, { passive: true, once: true });
    return () => window.removeEventListener('scroll', close);
  }, [open]);

  return (
    <header className="nav-wrap">
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Main">
        <a className="brand" href="#top">
          <span className="brand-mark neu-in">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
              <path d="M4 18V7l8-3 8 3v11" />
              <path d="M9 18v-6h6v6" />
            </svg>
          </span>
          <span className="brand-txt">
            <strong>{CONTACT.name.split(' ')[0]} {CONTACT.name.split(' ')[2]}</strong>
            <small>Tamnet Systems</small>
          </span>
        </a>

        <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'active' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            className="icon-btn nav-phone"
            href={CONTACT.tel}
            aria-label={`Call ${CONTACT.name}`}
            title={`Call ${CONTACT.phone}`}
          >
            <IconPhone />
          </a>

          <a className="btn btn-primary nav-cta" href="#contact">
            Talk to me
          </a>

          <button
            className="icon-btn menu-btn"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="navLinks"
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
