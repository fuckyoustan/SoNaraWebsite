import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion/dom';

export default function App({ config, downloadOptions, release }) {
  const primary = downloadOptions.find((option) => option.primary);
  const source = downloadOptions.find((option) => !option.primary);
  const choices = [
    {
      id: 'releases',
      label: 'Get the app',
      title: 'Browse Android releases',
      description: primary?.description ?? 'Find published Android builds on GitHub.',
      href: config.primaryDownloadUrl,
      action: primary?.label ?? 'Browse releases',
      meta: release ? `Latest published: ${release.version}` : primary?.meta ?? 'GitHub Releases',
    },
    {
      id: 'source',
      label: 'Build from source',
      title: 'Read the source',
      description: source?.description ?? 'Follow development or build SoNara yourself.',
      href: source?.href ?? config.repositoryUrl,
      action: source?.label ?? 'Read the source',
      meta: source?.meta ?? config.license,
    },
  ];
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const panel = useRef(null);
  const selected = choices[active];

  useEffect(() => {
    if (!panel.current) return undefined;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const control = animate(panel.current, { opacity: [0, 1], y: [8, 0] }, {
      duration: preference.matches ? 0 : 0.24,
      ease: [0.2, 0, 0, 1],
    });
    const onPreferenceChange = (event) => { if (event.matches) control.complete(); };
    preference.addEventListener('change', onPreferenceChange);
    return () => {
      preference.removeEventListener('change', onPreferenceChange);
      control.stop();
    };
  }, [active]);

  function select(index) {
    setActive(index);
    tabs.current[index]?.focus();
  }

  function onTabKeyDown(event) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? choices.length - 1 : (active + (event.key === 'ArrowRight' ? 1 : -1) + choices.length) % choices.length;
    select(next);
  }

  return (
    <section className="release-paths" id="release-paths" aria-labelledby="release-paths-title">
      <div className="release-intro">
        <p className="eyebrow">Your next step</p>
        <h2 id="release-paths-title">Find your way to SoNara.</h2>
        <p>Choose a published Android build or follow the project from source.</p>
      </div>
      <div className="release-card">
        <div className="release-tabs js-only" role="tablist" aria-label="Ways to get SoNara">
          {choices.map((choice, index) => (
            <button
              key={choice.id}
              ref={(element) => { tabs.current[index] = element; }}
              type="button"
              role="tab"
              id={`release-tab-${choice.id}`}
              aria-controls="release-panel"
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onTabKeyDown}
              data-motion-hover="control"
            >
              {choice.label}
            </button>
          ))}
        </div>
        <div className="release-panel" id="release-panel" role="tabpanel" aria-labelledby={`release-tab-${selected.id}`} ref={panel}>
          <p className="release-meta">{selected.meta}</p>
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>
          <a className="release-action" href={selected.href} data-motion-hover="control">
            {selected.action}<span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
