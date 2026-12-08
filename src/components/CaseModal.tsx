import { useEffect, useRef } from 'react';
import type { SystemItem } from '../data/site';
import { IconClose } from './Icons';

interface ModalProps {
  readonly item: SystemItem | null;
  readonly onClose: () => void;
}

export function CaseModal({ item, onClose }: ModalProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!item) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key !== 'Tab' || !cardRef.current) return;

      const focusables = cardRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const isBuild = item.status === 'build';

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />

      <div className="modal-card neu" ref={cardRef}>
        <button className="modal-x" type="button" onClick={onClose} aria-label="Close detail" ref={closeRef}>
          <IconClose />
        </button>

        <div className="m-head">
          <span className={isBuild ? 'chip chip-amber' : 'chip chip-green'}>
            <span className={isBuild ? 'spin-dot' : 'live-dot'} />
            {isBuild ? 'In progress' : 'Live'}
          </span>
        </div>

        <h3 className="m-title" id="modal-title">
          {item.name}
        </h3>
        <p className="m-org">
          {item.org} · {item.place}
        </p>

        <div className="m-block">
          <h4>{isBuild ? 'What is there' : 'Where it runs'}</h4>
          <ul className="m-list">
            {item.detail.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <p className="m-note">{item.detail.note}</p>
      </div>
    </div>
  );
}
