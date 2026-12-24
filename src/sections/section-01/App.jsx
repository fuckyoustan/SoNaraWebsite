import { useEffect, useRef, useState } from 'react';
import menus from './menus.json';

export default function App({ config, wordmarkMarkSrc }) {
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
    <header className="sonara-header" id="site-navigation">
      <a className="brand" href="#overview" aria-label={`${config.name} overview`}>
        <img src={wordmarkMarkSrc} alt="" width="1024" height="1024" className="brand__mark" />
        <span className="brand__word" aria-hidden="true">oNara</span>
        <span className="brand__full-name">{config.name}</span>
      </a>
      <button
        ref={trigger}
        type="button"
        className="menu-trigger"
        hidden={!enhanced}
        aria-expanded={menuOpen}
        aria-controls="sonara-navigation-links"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMenuOpen((open) => !open)}
        data-motion-hover="control"
      >
        <span aria-hidden="true" className="menu-icon"><i /><i /></span>
        <span className="menu-label">Menu</span>
      </button>
      <nav
        id="sonara-navigation-links"
        className={`nav-links${menuOpen || !enhanced ? ' is-open' : ''}`}
        aria-label="Primary navigation"
      >
        {menus.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu} data-motion-hover="control">
            {item.label}
          </a>
        ))}
        <a className="nav-download" data-download-url={config.primaryDownloadUrl} href={config.primaryDownloadUrl} onClick={closeMenu} data-motion-hover="control">
          Get SoNara
        </a>
      </nav>
    </header>
  );
}
