import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion/dom';

export default function App({ features }) {
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [settle, setSettle] = useState(0);
  const frame = useRef(null);
  const track = useRef(null);
  const drag = useRef(null);
  const feature = features[active];

  useEffect(() => {
    if (!track.current) return undefined;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const controls = animate(track.current, { x: `calc(${-active * 100}% + ${dragging ? drag.current?.delta ?? 0 : 0}px)` }, {
      duration: motionPreference.matches ? 0 : 0.42,
      ease: [0.2, 0, 0, 1],
    });
    const onMotionChange = (event) => { if (event.matches) controls.complete(); };
    motionPreference.addEventListener('change', onMotionChange);
    return () => {
      motionPreference.removeEventListener('change', onMotionChange);
      controls.stop();
    };
  }, [active, dragging, settle]);

  function select(index) {
    setActive(Math.max(0, Math.min(features.length - 1, index)));
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      select(active + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      select(active - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      select(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      select(features.length - 1);
    }
  }

  function startDrag(event) {
    if (event.button !== 0 || event.target.closest('button')) return;
    drag.current = { start: event.clientX, delta: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function moveDrag(event) {
    if (!drag.current || !frame.current || !track.current) return;
    drag.current.delta = event.clientX - drag.current.start;
    track.current.style.transform = `translate3d(calc(${-active * 100}% + ${drag.current.delta}px), 0, 0)`;
  }

  function endDrag() {
    if (!drag.current) return;
    const delta = drag.current.delta;
    const width = frame.current?.clientWidth ?? 0;
    const next = width > 0 && Math.abs(delta) > width * 0.14
      ? active + (delta < 0 ? 1 : -1)
      : active;
    drag.current = null;
    setDragging(false);
    setActive(Math.max(0, Math.min(features.length - 1, next)));
    setSettle((value) => value + 1);
  }

  return (
    <section className="feature-carousel" id="features" aria-labelledby="feature-carousel-title">
      <div className="carousel-heading">
        <p className="eyebrow">A little more room to listen</p>
        <h2 id="feature-carousel-title">Made for the way you watch and listen.</h2>
      </div>
      <div
        className={`carousel-frame${dragging ? ' is-dragging' : ''}`}
        ref={frame}
        onKeyDown={handleKeyDown}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        tabIndex="0"
        aria-label="Feature carousel. Use the arrow keys or drag to browse features."
      >
        <div className="carousel-track" ref={track}>
          {features.map((item, index) => (
            <article className="feature-slide" key={item.id} aria-label={`${index + 1} of ${features.length}: ${item.title}`} aria-hidden={active !== index}>
              <div className="slide-copy">
                <p className="slide-number">{String(index + 1).padStart(2, '0')} / {String(features.length).padStart(2, '0')}</p>
                <p className="slide-eyebrow">{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <p className="slide-description">{item.description}</p>
              </div>
              <figure className="slide-image">
                <img src={item.screenshot} alt={item.title} loading={index === 0 ? 'eager' : 'lazy'} />
              </figure>
            </article>
          ))}
        </div>
      </div>
      <div className="carousel-controls js-only" aria-label="Feature carousel controls">
        <button type="button" onClick={() => select(active - 1)} disabled={active === 0} aria-label="Previous feature" data-motion-hover="control">←</button>
        <div className="carousel-pagination" role="group" aria-label="Choose a feature">
          {features.map((item, index) => (
            <button key={item.id} type="button" aria-label={`Show ${item.title}`} aria-current={active === index ? 'true' : undefined} onClick={() => select(index)} data-motion-hover="control" />
          ))}
        </div>
        <button type="button" onClick={() => select(active + 1)} disabled={active === features.length - 1} aria-label="Next feature" data-motion-hover="control">→</button>
      </div>
      <p className="carousel-live sr-only" aria-live="polite">{feature?.title}</p>
    </section>
  );
}
