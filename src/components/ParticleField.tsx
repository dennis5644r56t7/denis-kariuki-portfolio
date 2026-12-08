import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  tone: number;
  seed: number;
  alpha: number;
}

const COUNT = 240;
const MIN_DIST = 34;
// Same three colours as the reference engine (light theme).
const COLORS = [
  [44, 100, 237],
  [248, 66, 66],
  [255, 207, 3],
];

/**
 * Flow-field particle field. Points are short rotated capsules (rounded
 * rectangles), drift continuously on multi-scale noise, scatter off a cursor
 * ring, and are muted by velocity — matching the reference engine's shaders.
 */
export function ParticleField() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let time = 0;
    let ringX = 0;
    let ringY = 0;
    let targetX = 0;
    let targetY = 0;
    let particles: Particle[] = [];

    const seed = () => {
      // Poisson-like blue-noise: jittered grid, one particle per cell.
      const cols = Math.max(1, Math.ceil(Math.sqrt((w * h) / COUNT)));
      const rows = Math.max(1, Math.ceil(COUNT / cols));
      const cw = w / cols;
      const ch = h / rows;
      particles = [];

      for (let i = 0; i < COUNT; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        particles.push({
          x: (col + 0.15 + Math.random() * 0.7) * cw,
          y: (row + 0.15 + Math.random() * 0.7) * ch,
          vx: 0,
          vy: 0,
          length: 2.4 + Math.random() * 4.2,
          tone: Math.random(),
          seed: Math.random() * 100,
          alpha: 0.28 + Math.random() * 0.4,
        });
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      ringX = targetX = w * 0.5;
      ringY = targetY = h * 0.5;
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const drawCapsule = (x: number, y: number, length: number, angle: number, r: number, g: number, b: number, a: number) => {
      const thickness = 1.1;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.roundRect(-length / 2, -thickness / 2, length, thickness, thickness / 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (!reduced) time += 0.008;

      ringX += (targetX - ringX) * 0.035;
      ringY += (targetY - ringY) * 0.035;

      const unit = Math.min(w, h);
      const ringRadius = unit * (0.2 + Math.sin(time * 1.2) * 0.025 + Math.cos(time * 0.7) * 0.018);
      const ringWidth = unit * 0.12;

      // Spatial hash for separation — keeps the flock evenly spaced.
      const cell = MIN_DIST;
      const grid = new Map<string, Particle[]>();
      for (const p of particles) {
        const key = `${Math.floor(p.x / cell)},${Math.floor(p.y / cell)}`;
        const bucket = grid.get(key);
        if (bucket) bucket.push(p);
        else grid.set(key, [p]);
      }

      for (const p of particles) {
        // Continuous flow field: several spatial scales, animated in time.
        const a1 = Math.sin(p.y * 0.006 + time * 0.9) * 3.2;
        const a2 = Math.cos(p.x * 0.009 - time * 0.7) * 2.1;
        const a3 = Math.sin((p.x + p.y) * 0.003 + time * 0.45) * 1.6;
        const angle = a1 + a2 + a3 + p.seed * 0.006;

        if (!reduced) {
          p.vx += Math.cos(angle) * 0.085;
          p.vy += Math.sin(angle) * 0.085;
        }

        // Separation from close neighbours.
        const gx = Math.floor(p.x / cell);
        const gy = Math.floor(p.y / cell);
        for (let ox = -1; ox <= 1; ox++) {
          for (let oy = -1; oy <= 1; oy++) {
            const bucket = grid.get(`${gx + ox},${gy + oy}`);
            if (!bucket) continue;
            for (const n of bucket) {
              if (n === p) continue;
              const sx = p.x - n.x;
              const sy = p.y - n.y;
              const d2 = sx * sx + sy * sy;
              if (d2 < MIN_DIST * MIN_DIST && d2 > 0.01) {
                const d = Math.sqrt(d2);
                const force = (1 - d / MIN_DIST) * 0.055;
                p.vx += (sx / d) * force;
                p.vy += (sy / d) * force;
              }
            }
          }
        }

        // Ring displacement — push away strongly inside the band.
        const dx = p.x - ringX;
        const dy = p.y - ringY;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist > ringRadius - ringWidth * 2 && dist < ringRadius + ringWidth) {
          const edge = dist < ringRadius
            ? (dist - (ringRadius - ringWidth * 2)) / (ringWidth * 2)
            : 1 - (dist - ringRadius) / ringWidth;
          const force = Math.max(0, edge) * 0.42;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.vx *= 0.93;
        p.vy *= 0.93;
        p.x += p.vx;
        p.y += p.vy;

        // Wrap so the field never empties out.
        const m = 24;
        if (p.x < -m) p.x = w + m;
        if (p.x > w + m) p.x = -m;
        if (p.y < -m) p.y = h + m;
        if (p.y > h + m) p.y = -m;

        // Colour mix + velocity muting, like the reference light scheme.
        const mix = Math.sin(p.seed + time * 0.25) * 0.5 + 0.5;
        const base = mix < 0.5 ? COLORS[0] : COLORS[1];
        const other = mix < 0.5 ? COLORS[1] : COLORS[2];
        const f = mix < 0.5 ? mix * 2 : (mix - 0.5) * 2;
        const speed = Math.min(1, Math.hypot(p.vx, p.vy) / 3.5);
        const mute = 0.45 + speed * 0.55;
        const r = Math.round((base[0] + (other[0] - base[0]) * f) * mute);
        const g = Math.round((base[1] + (other[1] - base[1]) * f) * mute);
        const b = Math.round((base[2] + (other[2] - base[2]) * f) * mute);
        const a = p.alpha * (0.5 + speed * 0.6);

        drawCapsule(p.x, p.y, p.length, angle, r, g, b, a);
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas className="particle-canvas" ref={ref} aria-hidden="true" />;
}
