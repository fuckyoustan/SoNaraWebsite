import { useEffect, useRef, useState } from 'react';
import { DownloadActions, Preview } from '../../components/site/SectionParts.jsx';

const menus = ['Overview', 'Features', 'Screenshots', 'Download'];

export default function App({ config, wordmarkMarkSrc, screenshots }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const trigger = useRef(null);

  useEffect(() => {
    setEnhanced(true);
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (trigger.current?.getAttribute('aria-expanded') !== 'true') return;
      setMenuOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="sonara-header" id="site-navigation">
        <a className="brand wordmark" href="#overview" aria-label={config.name}>
          <img src={wordmarkMarkSrc} alt="" width="1024" height="1024" className="brand__mark" />
          <span className="brand__word" aria-hidden="true">oNara</span>
          <span className="brand__full-name sr-only">{config.name}</span>
        </a>
        <button
          ref={trigger}
          type="button"
          className="menu-trigger"
          hidden={!enhanced}
          aria-expanded={menuOpen}
          aria-controls="sonara-navigation-links"
          onClick={() => setMenuOpen((open) => !open)}
          data-motion-hover="control"
        >
          <span className="menu-label">Menu</span>
        </button>
        <nav
          id="sonara-navigation-links"
          className={`nav-links${menuOpen || !enhanced ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          {menus.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} data-motion-hover="control">
              {item}
            </a>
          ))}
          <a className="nav-download" data-download-url={config.releasesUrl} href={config.primaryDownloadUrl} onClick={closeMenu} data-motion-hover="control">
            Get SoNara
          </a>
        </nav>
      </header>
      <section className="hero-stage" id="overview" tabIndex={-1}>
        <div className="hero-screen"><Preview screen={screenshots[2]} eager video /></div>
        <div className="hero-copy">
          <h1>Stay for the music. <span>Watch what you love.</span></h1>
          <p>SoNara brings YouTube and YouTube Music to Android with recommendations that stay on your phone.</p>
          <DownloadActions config={config} />
        </div>
        <div className="hero-screen"><Preview screen={screenshots[1]} eager video /></div>
      </section>
    </>
  );
}
