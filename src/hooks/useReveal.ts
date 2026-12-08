import { useEffect, useRef } from 'react';

/**
 * Reveals `.reveal` descendants as they enter the viewport.
 *
 * Two independent triggers are used on purpose: an IntersectionObserver for
 * the normal case, plus a geometry check on scroll/resize. If either one is
 * late or unavailable, content still appears instead of staying invisible.
 */
export function useReveal<T extends HTMLElement>() {
  const scope = useRef<T | null>(null);

  useEffect(() => {
    const root = scope.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>('.reveal'));
    if (targets.length === 0) return;

    const show = (el: HTMLElement) => {
      if (!el.classList.contains('in')) el.classList.add('in');
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      targets.forEach(show);
      return;
    }

    const pending = new Set(targets);

    const sweep = () => {
      const limit = window.innerHeight;
      for (const el of pending) {
        const { top } = el.getBoundingClientRect();
        // Reveal as soon as any part of the element is on screen. An earlier
        // version used a 92% cutoff, which left content sitting in the bottom
        // strip of the viewport permanently invisible if you stopped scrolling
        // there — a blank band with content behind it.
        if (top < limit) {
          show(el);
          pending.delete(el);
        }
      }
      if (pending.size === 0) detach();
    };

    let observer: IntersectionObserver | null = null;

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            show(entry.target as HTMLElement);
            pending.delete(entry.target as HTMLElement);
            observer?.unobserve(entry.target);
          }
          if (pending.size === 0) detach();
        },
        { rootMargin: '0px 0px 0px 0px', threshold: 0.01 },
      );
      targets.forEach((el) => observer?.observe(el));
    }

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        sweep();
      });
    };

    function detach() {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Catch anything already on screen at mount, and anything revealed after a
    // layout shift such as fonts loading or the browser restoring scroll.
    sweep();
    const t = window.setTimeout(sweep, 250);

    return () => {
      window.clearTimeout(t);
      detach();
    };
  }, []);

  return scope;
}
