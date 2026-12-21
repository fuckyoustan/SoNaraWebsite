const primaryLinks = [
  ['Overview', '#overview'],
  ['Features', '#features'],
  ['Screenshots', '#screenshots'],
  ['Privacy', '#privacy'],
  ['Download', '#download'],
];

export default function App({ config, logoSrc }) {
  const externalLinks = [
    ['GitHub', config.repositoryUrl],
    ['Releases', config.releasesUrl],
    ['Documentation', `${config.repositoryUrl}#readme`],
    [`License: ${config.license}`, `${config.repositoryUrl}/blob/main/License`],
  ];

  return (
    <footer className="sonara-footer" aria-label="SoNara site footer">
      <div className="sonara-footer-main">
        <a className="footer-brand" href="#overview" aria-label="SoNara, back to overview">
          <img src={logoSrc} alt="" width="37" height="51" />
          <span>{config.name}</span>
        </a>
        <nav className="footer-nav" aria-label="Page sections">
          {primaryLinks.map(([label, href]) => <a key={href} href={href} data-motion-hover="control">{label}</a>)}
        </nav>
        <nav className="footer-project-links" aria-label="Project links">
          {externalLinks.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" data-motion-hover="control">{label}</a>
          ))}
        </nav>
      </div>
      <div className="sonara-footer-bottom">
        <span>© {new Date().getFullYear()} SoNara contributors</span>
        <span>Music. Video. Your own pace.</span>
      </div>
    </footer>
  );
}
