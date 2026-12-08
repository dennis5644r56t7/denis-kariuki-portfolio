import { useCallback, useMemo, useState } from 'react';
import { CaseModal } from './components/CaseModal';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { LiveDemos } from './components/LiveDemos';
import { Nav } from './components/Nav';
import { Path } from './components/Path';
import { ParticleField } from './components/ParticleField';
import { ShotLightbox } from './components/ShotLightbox';
import { Stack } from './components/Stack';
import { StoreOS } from './components/StoreOS';
import { Systems } from './components/Systems';
import { CONTACT, SYSTEMS } from './data/site';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const scope = useReveal<HTMLDivElement>();
  const [openId, setOpenId] = useState<string | null>(null);
  const [shotOpen, setShotOpen] = useState(false);

  const active = useMemo(
    () => SYSTEMS.find((sys) => sys.id === openId) ?? null,
    [openId],
  );

  const open = useCallback((id: string) => setOpenId(id), []);
  const close = useCallback(() => setOpenId(null), []);
  const openShot = useCallback(() => setShotOpen(true), []);
  const closeShot = useCallback(() => setShotOpen(false), []);

  return (
    <div ref={scope}>
      <div className="ambient" aria-hidden="true">
        <span className="ambient-glow" />
      </div>
      <ParticleField />

      <a className="skip" href="#main">
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero onOpenShot={openShot} />
        <Systems onOpen={open} />
        <LiveDemos />
        <StoreOS />
        <Stack />
        <Path />
        <Contact />
      </main>

      <footer className="foot">
        <div className="wrap foot-inner">
          <span>
            © {new Date().getFullYear()} {CONTACT.name}
          </span>
          <a className="foot-link" href={CONTACT.cv} download>
            Download CV
          </a>
        </div>
      </footer>

      <CaseModal item={active} onClose={close} />
      <ShotLightbox open={shotOpen} onClose={closeShot} />
    </div>
  );
}
