import { useEffect, useRef } from 'react';
import { IconClose, IconExternal } from './Icons';

interface ShotLightboxProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function ShotLightbox({ open, onClose }: ShotLightboxProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Library system dashboard, enlarged">
      <div className="lightbox-backdrop" onClick={onClose} aria-hidden="true" />

      <div className="lightbox-inner">
        <div className="lightbox-bar">
          <div>
            <span className="mono">Live system</span>
            <b>Library Management System</b>
          </div>
          <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close enlarged image" ref={closeRef}>
            <IconClose />
          </button>
        </div>

        <div className="lightbox-stage" onClick={onClose}>
          <img
            src="./cardinal-otunga.png"
            alt="Cardinal Otunga High School Library Management System dashboard, enlarged"
            width="1920"
            height="1080"
            onClick={(e) => e.stopPropagation()}
          />
        </div>

        <div className="lightbox-foot">
          <span>Cardinal Otunga High School</span>
          <span className="mono">Tap outside to close</span>
          <a href="./cardinal-otunga.png" target="_blank" rel="noopener noreferrer">
            Open full size <IconExternal />
          </a>
        </div>
      </div>
    </div>
  );
}
