import { animate } from 'framer-motion/dom';

const standardEase = [0.2, 0, 0, 1] as const;

/** Same-page anchor scrolling owned by Framer Motion; native scroll keeps focus and hash semantics. */
export function initAnchorMotion(root: ParentNode = document): () => void {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let tween: ReturnType<typeof animate> | null = null;

  const stopTween = () => {
    tween?.stop();
    tween = null;
  };
  const scroll = (target: HTMLElement) => {
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - margin));
    const scrollTo = (value: number) => { window.scrollTo({ top: value, behavior: 'auto' }); };
    stopTween();
    if (motion.matches) { scrollTo(top); return; }
    const glide = animate({ scrollY: [window.scrollY, top] }, {
      duration: 0.3,
      ease: standardEase,
      onUpdate: (latest: { scrollY: number }) => scrollTo(latest.scrollY),
    });
    tween = glide;
    void glide.then(() => { if (tween === glide) tween = null; });
  };

  const onClick = (raw: Event) => {
    const event = raw as MouseEvent;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!link || !link.hash || link.origin !== window.location.origin) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    scroll(target);
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
  };

  const onMotionPreferenceChange = () => {
    if (motion.matches && tween) {
      tween.complete();
      stopTween();
    }
  };

  root.addEventListener('click', onClick);
  motion.addEventListener('change', onMotionPreferenceChange);

  return () => {
    stopTween();
    root.removeEventListener('click', onClick);
    motion.removeEventListener('change', onMotionPreferenceChange);
  };
}