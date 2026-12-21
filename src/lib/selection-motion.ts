import { animate } from 'framer-motion/dom';

const animations = new WeakMap<HTMLElement, ReturnType<typeof animate>>();
const motion = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
const moving = new Set<HTMLElement>();
const standardEase = [0.2, 0, 0, 1] as const;
const emphasizedEase = [0.05, 0.7, 0.1, 1] as const;

motion?.addEventListener('change', () => {
  if (!motion.matches) return;
  moving.forEach(panel => { animations.get(panel)?.complete(); if (panel.inert) panel.hidden = true; });
});

export function switchPanel(panels: HTMLElement[], next: HTMLElement, direction: 1 | -1 = 1): void {
  const previous = panels.find(panel => !panel.hidden && !panel.inert);
  panels.forEach(panel => {
    animations.get(panel)?.stop();
    animations.delete(panel);
    moving.delete(panel);
    panel.hidden = panel !== next;
    panel.inert = panel !== next;
    panel.toggleAttribute('aria-hidden', panel !== next);
    if (panel !== next) panel.setAttribute('aria-hidden', 'true');
    panel.classList.toggle('is-active', panel === next);
  });
  if (!previous || previous === next || motion?.matches) return;
  previous.hidden = false;
  const exit = animate(previous, { opacity: [1, 0], y: [0, -direction * 8] }, { duration: 0.2, ease: standardEase });
  animations.set(previous, exit);
  moving.add(previous);
  void exit.then(() => {
    if (animations.get(previous) !== exit) return;
    previous.hidden = true;
    animations.delete(previous);
    moving.delete(previous);
  });
  const enter = animate(next, { opacity: [0, 1], y: [direction * 8, 0] }, { duration: 0.2, ease: emphasizedEase });
  animations.set(next, enter);
  moving.add(next);
  void enter.then(() => { if (animations.get(next) === enter) { animations.delete(next); moving.delete(next); } });
}