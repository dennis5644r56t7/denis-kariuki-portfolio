import type { CSSProperties } from 'react';
import { EMPLOYER, STACK } from '../data/site';

const TICKER = ['Rust', 'Python', 'TypeScript', 'Kotlin', 'SQL', 'Tauri', 'React', 'FastAPI', 'M-Pesa', 'PostgreSQL', 'Redis'];

export function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-heading">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="eyebrow">
            <i />
            04 — Skills
          </span>
          <h2 id="stack-heading">Things I use.</h2>
          <p className="sec-sub">
            I use Rust and Python for services, TypeScript and React for interfaces, and PostgreSQL,
            SQLite and Redis for data. The audio work behind OmniVoice used WhisperX, PyAnnote,
            GPT-SoVITS and Demucs.
          </p>
        </header>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-row">
          {[...TICKER, ...TICKER].map((name, i) => (
            <span key={`${name}-${i}`}>
              {name}
              <em>·</em>
            </span>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="stack-grid">
          {STACK.map((group, i) => (
            <div
              key={group.kicker}
              className="stack-card neu reveal"
              style={{ '--delay': `${i * 60}ms` } as CSSProperties}
            >
              <span className="stack-kicker mono">{group.kicker}</span>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item.name} className={item.hot ? 'hot' : undefined}>
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="stack-foot">
          Also did Android apps, AI data annotation and M-Pesa integrations. Been at{' '}
          <a href={EMPLOYER.href} target="_blank" rel="noopener noreferrer">
            {EMPLOYER.name}
          </a>{' '}
          since {EMPLOYER.since}.
        </p>
      </div>
    </section>
  );
}
