import { useEffect, useRef } from 'react';
import { initializeCarousel } from '../../lib/carousel';

export default function App({ screenshots }) {
  const track = useRef(null);
  const previous = useRef(null);
  const next = useRef(null);
  const indicator = useRef(null);

  useEffect(() => {
    if (!track.current) return undefined;
    const items = [...track.current.querySelectorAll('[data-screen-card]')];
    return initializeCarousel({
      track: track.current,
      items,
      previous: previous.current,
      next: next.current,
      indicator: indicator.current,
    });
  }, []);

  return (
    <section className="screen-gallery" id="screenshots" tabIndex={-1} aria-labelledby="screen-gallery-title">
      <div className="screen-gallery-heading">
        <div>
          <p className="eyebrow">Inside SoNara</p>
          <h2 id="screen-gallery-title">Your screen. Your pace.</h2>
          <p>Real screens from the Android app, from video to your music library.</p>
        </div>
        <div className="screen-gallery-controls js-only">
          <button ref={previous} type="button" aria-label="Previous screenshots" data-motion-hover="control">Previous</button>
          <span ref={indicator} aria-live="polite">1 / {screenshots.length}</span>
          <button ref={next} type="button" aria-label="Next screenshots" data-motion-hover="control">Next</button>
        </div>
      </div>
      <div className="screen-gallery-track" ref={track} tabIndex="0" aria-label="SoNara app screenshots" role="group" aria-roledescription="carousel" data-motion-stagger>
        {screenshots.map((screenshot, index) => (
          <figure className="screen-card" data-screen-card data-motion-item key={screenshot.src}>
            <a className="screen-card-image" href={screenshot.src} draggable="false" target="_blank" rel="noreferrer" aria-label={`Open ${screenshot.label} screenshot`} data-motion-hover="image">
              <img src={screenshot.src} alt={screenshot.alt} width="1080" height="2384" loading="lazy" draggable="false" />
            </a>
            <figcaption><span>{String(index + 1).padStart(2, '0')}</span>{screenshot.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
