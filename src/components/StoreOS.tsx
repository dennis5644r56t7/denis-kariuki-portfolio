import { STORE_ARCHITECTURE, STORE_FACTS } from '../data/site';
import { IconDown } from './Icons';

export function StoreOS() {
  return (
    <section className="section section-alt" id="store" aria-labelledby="store-heading">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="eyebrow">
            <i />
            03 — Being built
          </span>
          <h2 id="store-heading">The school stores system.</h2>
          <p className="sec-sub">
            I built a management and accounting system for a school store. It covers stock, purchases,
            suppliers, issues, requisitions, budgets, payments and assets. There's a desktop client, a
            server on the school network, and a web client. I'm still developing it.
          </p>
        </header>

        <div className="store-grid">
          <div className="arch neu reveal">
            <div className="arch-head">
              <span className="mono">how it runs</span>
              <span className="chip chip-amber"><span className="spin-dot" /> In progress</span>
            </div>

            <div className="arch-flow">
              {STORE_ARCHITECTURE.map((layer, i) => (
                <div className="arch-step" key={layer.title}>
                  {i > 0 && (
                    <div className="arch-arrow" aria-hidden="true">
                      <IconDown />
                    </div>
                  )}
                  <div className="arch-layer">
                    <span className="arch-tag">{String(i + 1).padStart(2, '0')}</span>
                    <div className="arch-body">
                      <h3>{layer.title}</h3>
                      <p>{layer.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="store-side">
            <div className="panel neu reveal">
              <h3 className="panel-title">What it manages</h3>
              <ul className="feat-list store-features">
                {STORE_FACTS.map((item) => (
                  <li key={item.title}>
                    <b>{item.title}</b>
                    <span>{item.body}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="store-note neu-in reveal">
              <span className="mono">Built with</span>
              <p>Tauri · Rust · React · TypeScript · SQLite · Axum</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
