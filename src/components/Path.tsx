import type { CSSProperties } from 'react';
import { HIGH_SCHOOL, PLATFORMS_NOTE, SECURITY_NOTE, TIMELINE } from '../data/site';

export function Path() {
  return (
    <section className="section section-alt" id="path" aria-labelledby="path-heading">
      <div className="wrap path-grid">
        <div>
          <header className="sec-head reveal">
            <span className="eyebrow">
              <i />
              05 — Experience
            </span>
            <h2 id="path-heading">Experience.</h2>
            <p className="sec-sub">
              I started with freelance jobs at university, moved into AI and SaaS work, then joined
              Tamnet in May 2025. I finished at Kisii University in 2026.
            </p>
          </header>

          <ol className="timeline">
            {TIMELINE.map((entry, i) => (
              <li key={`${entry.year}-${i}`} className="reveal" style={{ '--delay': `${i * 70}ms` } as CSSProperties}>
                <span className="tl-year mono">{entry.year}</span>
                <div className="tl-body neu">
                  <h3>{entry.title}</h3>
                  <p>{entry.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="path-side">
          <div className="panel neu reveal">
            <h3 className="panel-title">Now</h3>
            <ul className="feat-list">
              <li>
                <b>Tamnet Systems</b>
                <span>I build and support the school library systems, work on M-Pesa integrations and train models. Kisii, since May 2025.</span>
              </li>
              <li>
                <b>Freelance work</b>
                <span>I build client systems and take on AI and SaaS projects.</span>
              </li>
              <li>
                <b>University of the People</b>
                <span>BSc Computer Science. Still going.</span>
              </li>
              <li>
                <b>High school</b>
                <span>{HIGH_SCHOOL}</span>
              </li>
            </ul>
          </div>

          <div className="panel neu reveal" style={{ '--delay': '60ms' } as CSSProperties}>
            <h3 className="panel-title">Security</h3>
            <p className="panel-lead">{SECURITY_NOTE.title}</p>
            <p className="panel-copy">{SECURITY_NOTE.body}</p>
          </div>

          <div className="panel neu reveal" style={{ '--delay': '90ms' } as CSSProperties}>
            <h3 className="panel-title">Platforms</h3>
            <p className="panel-lead">{PLATFORMS_NOTE.title}</p>
            <p className="panel-copy">{PLATFORMS_NOTE.body}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
