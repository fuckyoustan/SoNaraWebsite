/**
 * Particle wordmark behind the hero stage. Canvas 2D only: sample the text
 * once, then drift cream points that scatter and warm up near a pointer.
 * The frame clock is a Framer Motion animation; motion is paused offscreen or
 * in a hidden tab and frozen for reduced motion.
 */

import { animate } from 'framer-motion/dom';

export function particleBudget(width: number, height: number): number {
  return Math.round(Math.min(3600, Math.max(700, (width * height) / 300)));
}

export function scatterStrength(distance: number, radius: number, maxPush = 60): number {
  if (distance >= radius) return 0;
  if (distance <= 0) return maxPush;
  return (1 - distance / radius) * maxPush;
}

type Particle = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  heat: number;
  size: number;
  phase: number;
  speed: number;
  ampX: number;
  ampY: number;
  angle: number;
};

type Rgb = [number, number, number];

const REST: Rgb = [244, 241, 234];
const WARM: Rgb = [242, 182, 76];
const HOT: Rgb = [232, 133, 58];
const HEAT_STEPS = 8;
const X_STEPS = 5;
const FONT_STACK = '"Sora Variable", "Sora", sans-serif';
const WORDMARK = 'SoNara';

function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mix(a: Rgb, b: Rgb, t: number): Rgb {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function buildPalette(): string[][] {
  const palette: string[][] = [];
  for (let xi = 0; xi < X_STEPS; xi += 1) {
    const xRatio = xi / (X_STEPS - 1);
    const warmSide = mix(WARM, HOT, xRatio);
    const row: string[] = [];
    for (let hi = 0; hi < HEAT_STEPS; hi += 1) {
      const color = mix(REST, warmSide, hi / (HEAT_STEPS - 1));
      row.push(`rgb(${color[0]}, ${color[1]}, ${color[2]})`);
    }
    palette.push(row);
  }
  return palette;
}

function sampleWordmark(width: number, height: number, stageTop: number, budget: number, rng: () => number): { x: number; y: number }[] {
  const offscreen = document.createElement('canvas');
  offscreen.width = Math.max(1, Math.round(width));
  offscreen.height = Math.max(1, Math.round(height));
  const context = offscreen.getContext('2d', { willReadFrequently: true });
  if (!context) return [];

  const probe = 100;
  context.font = `800 ${probe}px ${FONT_STACK}`;
  const probeWidth = context.measureText(WORDMARK).width || probe * 3.6;
  let fontSize = Math.min((width * 0.76 * probe) / probeWidth, height * 0.5);
  context.font = `800 ${fontSize}px ${FONT_STACK}`;
  const textWidth = context.measureText(WORDMARK).width;
  const maxWidth = width * 0.86;
  if (textWidth > maxWidth) {
    fontSize *= maxWidth / textWidth;
    context.font = `800 ${fontSize}px ${FONT_STACK}`;
  }
  context.fillStyle = '#ffffff';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const centerY = Math.min(height - fontSize * 0.4, Math.max(0, stageTop + fontSize * 0.07));
  context.fillText(WORDMARK, width / 2, centerY);

  const pixels = context.getImageData(0, 0, offscreen.width, offscreen.height).data;
  const xs: number[] = [];
  const ys: number[] = [];
  for (let y = 0; y < offscreen.height; y += 1) {
    const row = y * offscreen.width * 4;
    for (let x = 0; x < offscreen.width; x += 1) {
      if (pixels[row + x * 4 + 3] > 128) {
        xs.push(x);
        ys.push(y);
      }
    }
  }
  const total = xs.length;
  if (!total) return [];
  const count = Math.min(budget, total);
  const used = new Uint8Array(total);
  const picks: { x: number; y: number }[] = [];
  let guard = 0;
  while (picks.length < count && guard < count * 40) {
    guard += 1;
    const index = Math.floor(rng() * total);
    if (used[index]) continue;
    used[index] = 1;
    picks.push({ x: xs[index] + rng(), y: ys[index] + rng() });
  }
  return picks;
}

export function initHeroParticles(panel: HTMLElement, toggle?: HTMLButtonElement | null): () => void {
  const canvas = panel.querySelector<HTMLCanvasElement>('[data-hero-particles]');
  if (!canvas) return () => {};
  const setState = (state: string) => {
    canvas.dataset.particleState = state;
  };
  const hideToggle = () => {
    if (toggle) toggle.hidden = true;
  };
  const context = canvas.getContext('2d');
  if (!context) {
    setState('unsupported');
    hideToggle();
    return () => {};
  }
  if (toggle) toggle.hidden = false;

  const palette = buildPalette();
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionQuery.matches;
  let disposed = false;
  let generation = 0;
  let particles: Particle[] = [];
  let cssWidth = 1;
  let cssHeight = 1;
  let radius = 160;
  let clock: ReturnType<typeof animate> | null = null;
  let visible = true;
  let userPaused = false;
  let lastBuiltWidth = 0;
  let lastBuiltHeight = 0;
  const pointer = { active: false, x: 0, y: 0 };
  const syncToggle = () => {
    if (!toggle) return;
    toggle.textContent = userPaused ? 'Play motion' : 'Pause motion';
  };

  const measure = () => {
    const rect = panel.getBoundingClientRect();
    cssWidth = Math.max(1, Math.round(rect.width));
    cssHeight = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    radius = Math.min(240, Math.max(140, cssWidth * 0.22));
  };

  const buildParticles = () => {
    const rng = seeded(0x50a4a);
    const panelRect = panel.getBoundingClientRect();
    const stageRect = panel.querySelector<HTMLElement>('.hero__stage')?.getBoundingClientRect();
    const stageTop = stageRect && stageRect.height > 0 ? stageRect.top - panelRect.top : cssHeight * 0.5;
    const picks = sampleWordmark(cssWidth, cssHeight, stageTop, particleBudget(cssWidth, cssHeight), rng);
    particles = picks.map((pick) => ({
      x: pick.x,
      y: pick.y,
      dx: 0,
      dy: 0,
      heat: 0,
      size: 0.55 + rng(),
      phase: rng() * Math.PI * 2,
      speed: 0.0007 + rng() * 0.0009,
      ampX: 0.6 + rng() * 1.1,
      ampY: 0.5 + rng() * 0.9,
      angle: rng() * Math.PI * 2,
    }));
    lastBuiltWidth = cssWidth;
    lastBuiltHeight = cssHeight;
  };

  const paint = (time: number, still: boolean) => {
    context.clearRect(0, 0, cssWidth, cssHeight);
    for (const particle of particles) {
      let driftX = 0;
      let driftY = 0;
      let targetX = 0;
      let targetY = 0;
      let targetHeat = 0;
      if (!still) {
        driftX = Math.sin(time * particle.speed + particle.phase) * particle.ampX;
        driftY = Math.cos(time * particle.speed * 0.83 + particle.phase) * particle.ampY;
        if (pointer.active) {
          const vx = particle.x - pointer.x;
          const vy = particle.y - pointer.y;
          const distance = Math.hypot(vx, vy);
          const push = scatterStrength(distance, radius, 64);
          if (push > 0) {
            if (distance > 0.001) {
              targetX = (vx / distance) * push;
              targetY = (vy / distance) * push;
            } else {
              targetX = Math.cos(particle.angle) * push;
              targetY = Math.sin(particle.angle) * push;
            }
            targetHeat = Math.min(1, push / 40);
          }
        }
        particle.dx += (targetX - particle.dx) * 0.16;
        particle.dy += (targetY - particle.dy) * 0.16;
        particle.heat += (targetHeat - particle.heat) * 0.14;
      }
      const px = particle.x + driftX + (still ? 0 : particle.dx);
      const py = particle.y + driftY + (still ? 0 : particle.dy);
      const xIndex = Math.min(X_STEPS - 1, Math.max(0, Math.floor((px / cssWidth) * X_STEPS)));
      const heatIndex = still ? 0 : Math.min(HEAT_STEPS - 1, Math.round(particle.heat * (HEAT_STEPS - 1)));
      context.fillStyle = palette[xIndex][heatIndex];
      context.fillRect(px - particle.size / 2, py - particle.size / 2, particle.size, particle.size);
    }
  };

  const drawStill = () => {
    for (const particle of particles) {
      particle.dx = 0;
      particle.dy = 0;
      particle.heat = 0;
    }
    paint(0, true);
  };

  const shouldRun = () => visible && !document.hidden && !reducedMotion && !userPaused;

  const start = () => {
    if (!particles.length || !shouldRun()) return;
    setState('running');
    if (clock) return;
    const tick = animate({ frame: [0, 1] }, {
      duration: 1,
      repeat: Infinity,
      ease: 'linear',
      onUpdate: () => paint(performance.now(), false),
    });
    clock = tick;
    void tick.then(() => { if (clock === tick) clock = null; });
  };

  const stop = () => {
    clock?.stop();
    clock = null;
  };

  const sync = () => {
    if (!particles.length) return;
    syncToggle();
    if (reducedMotion) {
      stop();
      drawStill();
      setState('static');
      return;
    }
    if (shouldRun()) {
      start();
    } else {
      stop();
      setState('paused');
    }
  };

  const build = async () => {
    const token = ++generation;
    setState('loading');
    try {
      if ('fonts' in document) {
        await Promise.race([
          document.fonts.load(`800 100px ${FONT_STACK}`).catch(() => []),
          new Promise((resolve) => setTimeout(resolve, 2500)),
        ]);
      }
    } catch {
      // Fallback font is fine; the wordmark still samples.
    }
    if (disposed || token !== generation) return;
    measure();
    buildParticles();
    if (!particles.length) {
      setState('unsupported');
      hideToggle();
      return;
    }
    sync();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const rect = panel.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  };
  const onPointerDown = (event: PointerEvent) => {
    if (reducedMotion) return;
    const rect = panel.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  };
  const onPointerEnd = (event: PointerEvent) => {
    if (event.pointerType !== 'touch') return;
    pointer.active = false;
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    pointer.active = false;
  };

  panel.addEventListener('pointermove', onPointerMove, { passive: true });
  panel.addEventListener('pointerdown', onPointerDown, { passive: true });
  panel.addEventListener('pointerup', onPointerEnd, { passive: true });
  panel.addEventListener('pointercancel', onPointerEnd, { passive: true });
  panel.addEventListener('pointerleave', onPointerLeave, { passive: true });

  const onToggle = () => {
    if (reducedMotion) return;
    userPaused = !userPaused;
    pointer.active = false;
    if (userPaused) {
      stop();
      setState('paused');
      syncToggle();
    } else {
      sync();
    }
  };
  toggle?.addEventListener('click', onToggle);

  const intersection = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    sync();
  });
  intersection.observe(panel);

  const onVisibility = () => sync();
  document.addEventListener('visibilitychange', onVisibility);

  const resizeObserver = new ResizeObserver(() => {
    const rect = panel.getBoundingClientRect();
    const width = Math.round(rect.width);
    const height = Math.round(rect.height);
    if (!width || !height) return;
    if (!lastBuiltWidth) return;
    if (width === lastBuiltWidth && height === lastBuiltHeight) return;
    void build();
  });
  resizeObserver.observe(panel);

  const onMotionChange = () => {
    reducedMotion = motionQuery.matches;
    sync();
  };
  motionQuery.addEventListener('change', onMotionChange);

  void build();

  return () => {
    disposed = true;
    generation += 1;
    stop();
    intersection.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    motionQuery.removeEventListener('change', onMotionChange);
    panel.removeEventListener('pointermove', onPointerMove);
    panel.removeEventListener('pointerdown', onPointerDown);
    panel.removeEventListener('pointerup', onPointerEnd);
    panel.removeEventListener('pointercancel', onPointerEnd);
    panel.removeEventListener('pointerleave', onPointerLeave);
    toggle?.removeEventListener('click', onToggle);
  };
}
