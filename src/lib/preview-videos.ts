/** Play `[data-preview-video]` loops only while they are on screen, and
 *  never when the visitor prefers reduced motion. */
export function initPreviewVideos(root: Document = document): () => void {
  const videos = Array.from(root.querySelectorAll<HTMLVideoElement>('video[data-preview-video]'));
  if (videos.length === 0 || typeof IntersectionObserver === 'undefined') return () => undefined;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pause = (video: HTMLVideoElement) => video.pause();
  const pauseAll = () => videos.forEach(pause);

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting && !reducedMotion.matches) {
          void video.play().catch(() => undefined);
        } else {
          pause(video);
        }
      }
    },
    { threshold: 0.2, rootMargin: '120px' },
  );
  videos.forEach((video) => observer.observe(video));

  const onMotionPreferenceChange = () => {
    if (reducedMotion.matches) pauseAll();
  };
  reducedMotion.addEventListener?.('change', onMotionPreferenceChange);

  return () => {
    observer.disconnect();
    reducedMotion.removeEventListener?.('change', onMotionPreferenceChange);
    pauseAll();
  };
}
