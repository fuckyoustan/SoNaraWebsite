import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion/dom';

const featureOrder = ['video', 'music', 'themes'];

export default function App({ features }) {
  const items = featureOrder.map((id) => features.find((feature) => feature.id === id)).filter(Boolean);
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const panel = useRef(null);
  const selected = items[active] ?? items[0];

  useEffect(() => {
    if (!panel.current || !selected) return undefined;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const control = animate(panel.current, { opacity: [0, 1], y: [10, 0] }, {
      duration: preference.matches ? 0 : 0.28,
      ease: [0.05, 0.7, 0.1, 1],
    });
    const onPreferenceChange = (event) => { if (event.matches) control.complete(); };
    preference.addEventListener('change', onPreferenceChange);
    return () => {
      preference.removeEventListener('change', onPreferenceChange);
      control.stop();
    };
  }, [active, selected]);

  function onTabKeyDown(event) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (active + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  if (!selected) return null;

  return (
    <section className="feature-detail" aria-labelledby="feature-detail-title">
      <header className="feature-detail-heading">
        <p className="eyebrow">A little more room to listen</p>
        <h2 id="feature-detail-title">Keep the parts you love close.</h2>
      </header>
      <div className="feature-detail-layout">
        <div className="feature-tabs js-only" role="tablist" aria-label="SoNara features" aria-orientation="vertical">
          {items.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => { tabs.current[index] = element; }}
              type="button"
              role="tab"
              id={`detail-tab-${item.id}`}
              aria-controls="feature-detail-panel"
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onTabKeyDown}
              data-motion-hover="row"
            >
              <span>{item.eyebrow}</span>
              <strong>{item.title}</strong>
            </button>
          ))}
        </div>
        <div className="feature-detail-panel" id="feature-detail-panel" role="tabpanel" aria-labelledby={`detail-tab-${selected.id}`} ref={panel}>
          <div className="feature-detail-copy">
            <p className="eyebrow">{selected.eyebrow}</p>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
          </div>
          <figure className="feature-detail-image">
            <img src={selected.screenshot} alt={`${selected.title} in SoNara`} loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
