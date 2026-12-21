/** Fill a fixed top hairline with the document's reading position. One rAF per scroll frame. */
export function initScrollProgress(fill: HTMLElement): () => void {
  let frame = 0;
  const update = () => {
    frame = 0;
    const { scrollHeight, clientHeight } = document.documentElement;
    const y = window.scrollY;
    const max = scrollHeight - clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    fill.style.transform = `scaleX(${ratio})`;
  };
  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', update);
  update();
  return () => {
    if (frame) cancelAnimationFrame(frame);
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', update);
  };
}
