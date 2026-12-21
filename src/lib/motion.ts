import { animate, inView } from 'framer-motion/dom';

type HoverKind = 'control' | 'row' | 'image';
type HoverState = 'rest' | 'hover' | 'press';
type MotionControl = ReturnType<typeof animate>;

const standardEase = [0.2, 0, 0, 1] as const;
const emphasizedEase = [0.05, 0.7, 0.1, 1] as const;

function hoverValues(kind: HoverKind, state: HoverState) {
  if (state === 'press') {
    return kind === 'row' ? { x: 2, scale: 0.995 } : { y: 0, scale: 0.98 };
  }
  if (state === 'hover') {
    if (kind === 'row') return { x: 4, scale: 1 };
    if (kind === 'image') return { y: -4, scale: 1.01 };
    return { y: -2, scale: 1.01 };
  }
  return { x: 0, y: 0, scale: 1 };
}

export function initMotion(root: ParentNode = document): () => void {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const controls = new Set<MotionControl>();
  const observers: Array<() => void> = [];
  const listeners: Array<() => void> = [];
  let disposed = false;

  const afterHydration = (element: HTMLElement, setup: () => void) => {
    if (disposed) return;
    const island = element.closest('astro-island[ssr]');
    if (!island) {
      setup();
      return;
    }
    const onHydrate = () => { if (!disposed) setup(); };
    island.addEventListener('astro:hydrate', onHydrate, { once: true });
    listeners.push(() => island.removeEventListener('astro:hydrate', onHydrate));
  };

  const run = (element: HTMLElement, values: Parameters<typeof animate>[1], options: Parameters<typeof animate>[2] = {}) => {
    if (disposed || media.matches) return;
    const control = animate(element, values, options);
    controls.add(control);
    void control.then(() => controls.delete(control), () => controls.delete(control));
  };

  const reveal = (element: HTMLElement, delay = 0) => {
    run(element, { opacity: [0, 1], y: [14, 0] }, { duration: 0.5, delay, ease: emphasizedEase });
  };

  root.querySelectorAll<HTMLElement>('[data-motion-reveal]').forEach((element) => {
    observers.push(inView(element, () => reveal(element), { amount: 0.12 }));
  });

  root.querySelectorAll<HTMLElement>('[data-motion-stagger]').forEach((group) => {
    const items = [...group.querySelectorAll<HTMLElement>('[data-motion-item]')];
    if (!items.length) return;
    afterHydration(group, () => {
      observers.push(inView(group, () => {
        items.forEach((item, index) => reveal(item, Math.min(index * 0.06, 0.35)));
      }, { amount: 0.08 }));
    });
  });

  root.querySelectorAll<HTMLElement>('[data-motion-hover]').forEach((element) => {
    const kind = element.dataset.motionHover as HoverKind | undefined;
    if (kind !== 'control' && kind !== 'row' && kind !== 'image') return;

    afterHydration(element, () => {
      let hovered = false;
      let focused = false;
      let pressed = false;
      let current: MotionControl | null = null;
      const update = () => {
        current?.stop();
        current = null;
        if (media.matches || element.matches(':disabled')) return;
        const state: HoverState = pressed ? 'press' : hovered || focused ? 'hover' : 'rest';
        current = animate(element, hoverValues(kind, state), {
          duration: state === 'press' ? 0.12 : 0.18,
          ease: standardEase,
        });
        controls.add(current);
        const active = current;
        void active.then(() => controls.delete(active), () => controls.delete(active));
      };
      const onPointerEnter = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        hovered = true;
        update();
      };
      const onPointerLeave = () => { hovered = false; pressed = false; update(); };
      const onFocus = () => { focused = true; update(); };
      const onBlur = () => { focused = false; pressed = false; update(); };
      const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0 || element.matches(':disabled')) return;
        pressed = true;
        update();
      };
      const onPointerEnd = () => { if (pressed) { pressed = false; update(); } };

      element.addEventListener('pointerenter', onPointerEnter);
      element.addEventListener('pointerleave', onPointerLeave);
      element.addEventListener('focus', onFocus);
      element.addEventListener('blur', onBlur);
      element.addEventListener('pointerdown', onPointerDown);
      element.addEventListener('pointerup', onPointerEnd);
      element.addEventListener('pointercancel', onPointerEnd);
      listeners.push(() => {
        element.removeEventListener('pointerenter', onPointerEnter);
        element.removeEventListener('pointerleave', onPointerLeave);
        element.removeEventListener('focus', onFocus);
        element.removeEventListener('blur', onBlur);
        element.removeEventListener('pointerdown', onPointerDown);
        element.removeEventListener('pointerup', onPointerEnd);
        element.removeEventListener('pointercancel', onPointerEnd);
      });
    });
  });

  const onMotionChange = () => {
    if (!media.matches) return;
    controls.forEach((control) => control.complete());
    controls.clear();
  };
  media.addEventListener('change', onMotionChange);

  return () => {
    disposed = true;
    media.removeEventListener('change', onMotionChange);
    observers.forEach((dispose) => dispose());
    listeners.forEach((dispose) => dispose());
    controls.forEach((control) => control.stop());
    controls.clear();
  };
}
