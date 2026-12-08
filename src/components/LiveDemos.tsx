import type { CSSProperties } from 'react';
import { CONTACT, DEMOS } from '../data/site';
import { IconArrow, IconExternal } from './Icons';

export function LiveDemos() {
  const [featured, ...rest] = DEMOS;

  return (
    <section className="section" id="demos" aria-labelledby="demos-heading">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="eyebrow">
            <i />
            02 — Try them
          </span>
          <h2 id="demos-heading">Things I've put online.</h2>
          <p className="sec-sub">
            I put these online to test them. Some are demos and some are experiments. I checked that
            every link opens. They are not the school systems above.
          </p>
        </header>

        <div className="demos-layout">
          <a
            className="demo-feature neu reveal"
            href={featured.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="df-top">
              <span className="chip chip-blue">Featured</span>
              <IconExternal />
            </div>
            <span className="df-label mono">{featured.label}</span>
            <h3>{featured.name}</h3>
            <p>{featured.detail}</p>
            <span className="df-url mono">{featured.url.replace('https://', '').replace('http://', '')}</span>
            <span className="df-action">
              Open project <IconArrow />
            </span>
          </a>

          <div className="demo-list">
            {rest.map((demo, i) => (
              <a
                className="demo-row neu reveal"
                key={demo.url}
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ '--delay': `${i * 55}ms` } as CSSProperties}
              >
                <span className="dr-num mono">{String(i + 2).padStart(2, '0')}</span>
                <span className="dr-body">
                  <b>{demo.name}</b>
                  <span>{demo.detail}</span>
                  <span className="dr-url mono">{demo.url.replace('https://', '').replace('http://', '')}</span>
                </span>
                <span className="dr-tag mono">{demo.label}</span>
                <IconExternal />
              </a>
            ))}
          </div>
        </div>

        <div className="demos-foot neu-in reveal">
          <div>
            <span className="mono">Note</span>
            <p>
              A few other builds are private or sensitive, so they're not listed here. I can walk you
              through them in an interview.
            </p>
          </div>
          <a className="btn btn-ghost" href={`mailto:${CONTACT.email}`}>
            Ask me about them <IconArrow />
          </a>
        </div>
      </div>
    </section>
  );
}
