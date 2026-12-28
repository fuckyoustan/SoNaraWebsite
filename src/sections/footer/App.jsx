const primaryLinks = [
  ['Overview', '#overview'],
  ['Features', '#features'],
  ['Screenshots', '#screenshots'],
  ['Privacy', '#privacy'],
  ['Download', '#download'],
];

export default function App({ config, wordmarkMarkSrc }) {
  const externalLinks = [
    ['GitHub', config.repositoryUrl],
    ['Releases', config.releasesUrl],
    ['Documentation', `${config.repositoryUrl}#readme`],
    [`License: ${config.license}`, `${config.repositoryUrl}/blob/main/License`],
  ];

  return (
    <footer className="sonara-footer" aria-label="SoNara site footer">
      <div className="sonara-footer-main inner">
        <a className="footer-brand wordmark" href="#overview" aria-label="SoNara, back to overview">
          <img src={wordmarkMarkSrc} alt="" width="1024" height="1024" className="footer-brand__mark" />
          <span className="footer-brand__word" aria-hidden="true">oNara</span>
        </a>
        <nav className="footer-nav" aria-label="Page sections">
          {primaryLinks.map(([label, href]) => <a key={href} href={href} data-motion-hover="control">{label}</a>)}
        </nav>
        <nav className="footer-project-links" aria-label="Project links">
          {externalLinks.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" data-motion-hover="control">{label}</a>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} SoNara contributors</small>
      </div>
    </footer>
  );
}
