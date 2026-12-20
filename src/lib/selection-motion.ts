const animations = new WeakMap<HTMLElement, Animation>();
const motion = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
const moving = new Set<HTMLElement>();
motion?.addEventListener('change', () => {
  if (!motion.matches) return;
  moving.forEach(panel => { animations.get(panel)?.finish(); if (panel.inert) panel.hidden = true; });
});

export function switchPanel(panels: HTMLElement[], next: HTMLElement, direction: 1 | -1 = 1): void {
  const previous = panels.find(panel => !panel.hidden && !panel.inert);
  panels.forEach(panel => {
    animations.get(panel)?.cancel();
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
  const exit = previous.animate([{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: `translateX(${-direction * 8}px)` }], { duration: 200, easing: 'cubic-bezier(.2, 0, 0, 1)' });
  animations.set(previous, exit);
  moving.add(previous);
  void exit.finished.then(() => {
    if (animations.get(previous) !== exit) return;
    previous.hidden = true;
    animations.delete(previous);
    moving.delete(previous);
  }).catch(() => {});
  const enter = next.animate([{ opacity: 0, transform: `translateX(${direction * 8}px)` }, { opacity: 1, transform: 'translateX(0)' }], { duration: 200, easing: 'cubic-bezier(.05, .7, .1, 1)' });
  animations.set(next, enter);
  moving.add(next);
  void enter.finished.then(() => { if (animations.get(next) === enter) { animations.delete(next); moving.delete(next); } }).catch(() => {});
}

export function revealOnce(target: HTMLElement): void {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const finish = () => {
    target.classList.add('is-revealed');
    target.classList.remove('will-reveal');
  };
  if (motion.matches || !('IntersectionObserver' in window)) { finish(); return; }
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    target.classList.add('will-reveal');
    requestAnimationFrame(() => { target.getBoundingClientRect(); target.classList.add('is-revealed'); });
    observer.disconnect();
  }, { threshold: 0.15 });
  observer.observe(target);
  motion.addEventListener('change', () => { if (motion.matches) { observer.disconnect(); finish(); } }, { once: true });
}
