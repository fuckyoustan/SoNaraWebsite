export default function App({ config, screenshots }) {
  const music = screenshots.find((screenshot) => screenshot.label === 'Music player');
  const home = screenshots.find((screenshot) => screenshot.label === 'Home feed');
  const video = screenshots.find((screenshot) => screenshot.label === 'Video player');
  const screens = [music, home, video].filter(Boolean);

  return (
    <section className="hero" id="overview" aria-labelledby="sonara-hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">A private Android client</p>
          <h1 id="sonara-hero-title">Stay for the music.<br /><span>Watch what you love.</span></h1>
          <p className="description">{config.description}</p>
          <div className="hero-actions">
            <a className="primary-link" data-download-url={config.primaryDownloadUrl} href={config.primaryDownloadUrl} data-motion-hover="control">Download SoNara</a>
            <a className="source-link" href={config.repositoryUrl} data-motion-hover="control">View the source</a>
          </div>
          <p className="hero-note">Free and open source · {config.androidRequirement}</p>
        </div>
        <div className="hero-stage" aria-label="SoNara app screens">
          {screens.map((screenshot, index) => (
            <figure className={`hero-screen screen-${index + 1}`} key={screenshot.src}>
              <img src={screenshot.src} alt={screenshot.alt} loading={index === 1 ? 'eager' : 'lazy'} />
              <figcaption>{screenshot.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="stage-rule" aria-hidden="true"><span>Video</span><i /><span>Music</span><i /><span>On-device recommendations</span></div>
    </section>
  );
}
