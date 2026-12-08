import type { CSSProperties } from 'react';
import { CONTACT, EMPLOYER, LIVE_SCHOOLS } from '../data/site';
import { useCountUp } from '../hooks/useCountUp';
import { IconArrow, IconDownload, IconExternal, IconExpand } from './Icons';

function Counter({ value }: { readonly value: number }) {
  const ref = useCountUp<HTMLSpanElement>(value);
  return <span ref={ref}>0</span>;
}

export function Hero({ onOpenShot }: { readonly onOpenShot: () => void }) {
  return (
    <section className="hero section" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="badge reveal">
            <span className="live-dot" />
            Open to work
          </span>

          <h1 className="reveal" style={{ '--delay': '60ms' } as CSSProperties}>
            Software Developer
          </h1>

          <p className="lead reveal" style={{ '--delay': '120ms' } as CSSProperties}>
            I'm a 2026 Software Engineering graduate from Kisii University, currently advancing my
            studies at the University of the People. I have practical experience in enterprise
            systems, school management, machine learning, and backend development, and I build and
            maintain the software organisations rely on, from business systems and library software
            to M-Pesa payments and AI tools. I work at {EMPLOYER.name} in Kisii and take on
            freelance systems work alongside it. I keep things simple and dependable, because a business can't
            stop when the internet does. My attachment at {EMPLOYER.name}, my freelance work, and my
            own projects have given me solid skills in scoping, database design, M-Pesa integration,
            ML model selection and training, and technical documentation.
          </p>

          <div className="hero-actions reveal" style={{ '--delay': '180ms' } as CSSProperties}>
            <a className="btn btn-primary" href="#systems">
              See the systems
              <IconArrow />
            </a>
            <a className="btn btn-ghost" href={CONTACT.cv} download>
              <IconDownload />
              Download CV
            </a>
          </div>

          <dl className="stats reveal" style={{ '--delay': '240ms' } as CSSProperties}>
            <div className="stat">
              <dt className="stat-num">
                <Counter value={LIVE_SCHOOLS.length} />
              </dt>
              <dd>
                Schools I built for
                <small>library system</small>
              </dd>
            </div>
            <div className="stat">
              <dt className="stat-num">2026</dt>
              <dd>
                Finished university
                <small>Kisii University</small>
              </dd>
            </div>
            <div className="stat">
              <dt className="stat-num">2025</dt>
              <dd>
                Joined Tamnet
                <small>still here now</small>
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual reveal" style={{ '--delay': '120ms' } as CSSProperties}>
          <div className="showcase neu">
            <div className="showcase-head">
              <div>
                <span className="eyebrow"><i /> Live system</span>
                <h2>Library Management System</h2>
                <p>Cardinal Otunga High School</p>
              </div>
              <span className="chip chip-green">
                <span className="live-dot" />
                In use
              </span>
            </div>

            <button className="shot-button" type="button" onClick={onOpenShot}>
              <img
                src="./cardinal-otunga.png"
                alt="Cardinal Otunga High School Library Management System dashboard, showing books, students, active borrowings and overdue records"
                width="1920"
                height="1080"
                fetchPriority="high"
              />
              <span className="shot-zoom"><IconExpand /> Enlarge</span>
            </button>

            <div className="showcase-meta">
              <div>
                <span className="mono">Developer</span>
                <b>{EMPLOYER.name}</b>
              </div>
              <div>
                <span className="mono">Since</span>
                <b>{EMPLOYER.since}</b>
              </div>
              <div>
                <span className="mono">Deployments</span>
                <b>{LIVE_SCHOOLS.length} schools</b>
              </div>
              <a className="showcase-link" href="#systems">
                View case study <IconExternal />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
