import { animate } from 'framer-motion/dom';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

export interface CarouselOptions {
  track: HTMLElement;
  items: HTMLElement[];
  previous?: HTMLButtonElement | null;
  next?: HTMLButtonElement | null;
  indicator?: HTMLElement | null;
}

export function initializeCarousel({ track, items, previous = null, next = null, indicator = null }: CarouselOptions): () => void {
  if (items.length === 0) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const paddingLeft = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const snapPositions = () => {
    const trackLeft = track.getBoundingClientRect().left;
    const pad = paddingLeft();
    const max = maxScroll();
    return items.map((item) => clamp(Math.round(track.scrollLeft + item.getBoundingClientRect().left - trackLeft - pad), 0, max));
  };
  const centerIndex = () => {
    const positions = snapPositions();
    const left = track.scrollLeft;
    let index = 0;
    let distance = Infinity;
    positions.forEach((position, i) => {
      const d = Math.abs(position - left);
      if (d <= distance) { distance = d; index = i; }
    });
    return index;
  };
  let tween: ReturnType<typeof animate> | null = null;
  const stopTween = () => {
    tween?.stop();
    tween = null;
  };
  const settleTween = (left: number) => {
    stopTween();
    const settle = animate(track.scrollLeft, left, {
      duration: 0,
      onUpdate: (value) => { track.scrollLeft = value; },
    });
    tween = settle;
    void settle.then(() => { if (tween === settle) tween = null; });
  };
  const scrollTo = (index: number) => {
    const item = items[clamp(index, 0, items.length - 1)];
    const offset = track.scrollLeft + item.getBoundingClientRect().left - track.getBoundingClientRect().left - paddingLeft();
    const left = clamp(Math.round(offset), 0, maxScroll());
    stopTween();
    if (motion.matches) { track.scrollLeft = left; return; }
    const glide = animate(track.scrollLeft, left, {
      duration: 0.3,
      ease: [0.2, 0, 0, 1],
      onUpdate: (value) => { track.scrollLeft = value; },
    });
    tween = glide;
    void glide.then(() => { if (tween === glide) tween = null; });
  };
  const onMotionPreferenceChange = () => {
    if (motion.matches && tween) settleTween(track.scrollLeft);
  };
  motion.addEventListener('change', onMotionPreferenceChange);
  let frame = 0;
  const update = () => {
    const index = centerIndex();
    if (previous) previous.disabled = index === 0;
    if (next) next.disabled = index === items.length - 1;
    if (indicator) indicator.textContent = `${index + 1} / ${items.length}`;
  };
  const onScroll = () => { if (frame) return; frame = requestAnimationFrame(() => { frame = 0; update(); }); };
  const onResize = () => update();
  const onKeydown = (event: KeyboardEvent) => {
    const key = event.key;
    if (key === 'ArrowRight') { event.preventDefault(); scrollTo(centerIndex() + 1); }
    else if (key === 'ArrowLeft') { event.preventDefault(); scrollTo(centerIndex() - 1); }
    else if (key === 'Home') { event.preventDefault(); scrollTo(0); }
    else if (key === 'End') { event.preventDefault(); scrollTo(items.length - 1); }
  };
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let startLeft = 0;
  let pointerId = 0;
  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    stopTween();
    dragging = true;
    moved = false;
    startX = event.clientX;
    startY = event.clientY;
    startLeft = track.scrollLeft;
    pointerId = event.pointerId;
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!dragging || event.pointerId !== pointerId) return;
    if (Math.abs(event.clientY - startY) > Math.abs(event.clientX - startX) - 4) return; // mostly vertical: keep page scrolling
    const dx = event.clientX - startX;
    if (Math.abs(dx) > 4) {
      moved = true;
      if (!track.hasPointerCapture(pointerId)) {
        try { track.setPointerCapture(pointerId); } catch {}
      }
    }
    track.scrollLeft = startLeft - dx;
  };
  const onPointerEnd = (event: PointerEvent) => {
    if (!dragging || event.pointerId !== pointerId) return;
    dragging = false;
    if (track.hasPointerCapture(pointerId)) track.releasePointerCapture(pointerId);
    update();
  };
  const onSuppressClick = (event: Event) => {
    if (!moved) return;
    event.preventDefault();
    event.stopPropagation();
    moved = false;
  };
  track.addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onResize);
  track.addEventListener('keydown', onKeydown);
  track.addEventListener('pointerdown', onPointerDown);
  track.addEventListener('pointermove', onPointerMove);
  track.addEventListener('pointerup', onPointerEnd);
  track.addEventListener('pointercancel', onPointerEnd);
  track.addEventListener('click', onSuppressClick, true);
  previous?.addEventListener('click', () => scrollTo(centerIndex() - 1));
  next?.addEventListener('click', () => scrollTo(centerIndex() + 1));
  update();
  return () => {
    if (frame) cancelAnimationFrame(frame);
    stopTween();
    motion.removeEventListener('change', onMotionPreferenceChange);
    track.removeEventListener('scroll', onScroll);
    removeEventListener('resize', onResize);
    track.removeEventListener('keydown', onKeydown);
    track.removeEventListener('pointerdown', onPointerDown);
    track.removeEventListener('pointermove', onPointerMove);
    track.removeEventListener('pointerup', onPointerEnd);
    track.removeEventListener('pointercancel', onPointerEnd);
    track.removeEventListener('click', onSuppressClick, true);
  };
}
