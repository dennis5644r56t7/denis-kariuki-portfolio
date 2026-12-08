import type { CSSProperties } from 'react';
import { LIVE_SCHOOLS, SYSTEMS, type SystemItem } from '../data/site';
import { IconArrow, IconLibrary, IconStore } from './Icons';

const ICONS = {
  library: IconLibrary,
  store: IconStore,
} as const;

interface SystemsProps {
  readonly onOpen: (id: string) => void;
}

export function Systems({ onOpen }: SystemsProps) {
  return (
    <section className="section" id="systems" aria-labelledby="systems-heading">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="eyebrow">
            <i />
            01 — The school systems
          </span>
          <h2 id="systems-heading">Systems in use.</h2>
          <p className="sec-sub">
            I build systems for schools and businesses. I built the library system at Tamnet Systems
            and it is now used at {LIVE_SCHOOLS.length} schools: {LIVE_SCHOOLS.join(', ')}. I also built
            business systems, payment tools, law firm software and fleet tools. Some of those are in the{' '}
            <a className="inline-link" href="#demos">
              demos below
            </a>
            .
          </p>
        </header>

        <div className="systems-grid">
          {SYSTEMS.map((sys, i) => (
            <SystemCard key={sys.id} sys={sys} onOpen={onOpen} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CardProps {
  readonly sys: SystemItem;
  readonly onOpen: (id: string) => void;
  readonly delay: number;
}

function SystemCard({ sys, onOpen, delay }: CardProps) {
  const Icon = ICONS[sys.icon];
  const isBuild = sys.status === 'build';

  return (
    <article
      className={`sys-card neu reveal${isBuild ? ' sys-card-build' : ''}`}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      <div className="sys-top">
        <span className="sys-icon">
          <Icon />
        </span>
        <span className={isBuild ? 'chip chip-amber' : 'chip chip-green'}>
          <span className={isBuild ? 'spin-dot' : 'live-dot'} />
          {isBuild ? 'Building' : 'Live'}
        </span>
      </div>

      <h3>{sys.name}</h3>
      <p className="sys-org">
        {sys.org} <span className="sys-org-sep">·</span> {sys.place}
      </p>

      {sys.employer ? (
        <p className="sys-credit">
          At{' '}
          <a href={sys.employer.href} target="_blank" rel="noopener noreferrer">
            {sys.employer.name}
          </a>{' '}
          <span>· since {sys.employer.since}</span>
        </p>
      ) : (
        <p className="sys-credit">
          <span>Still building it</span>
        </p>
      )}

      <p className="sys-desc">{sys.summary}</p>

      <ul className="tags">
        {sys.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <button className="link-btn" type="button" onClick={() => onOpen(sys.id)}>
        {isBuild ? "What's there" : 'See the schools'}
        <IconArrow />
      </button>
    </article>
  );
}
