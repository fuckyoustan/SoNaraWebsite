export function DownloadActions({ config, closing = false }) {
  return (
    <div className="hero-actions">
      <a className={`button button--primary${closing ? ' download-primary' : ''}`}
        data-download-url={config.releasesUrl} href={config.primaryDownloadUrl} data-motion-hover="control">
        Download SoNara
      </a>
      <a className="button button--secondary" href={config.releasesUrl} data-motion-hover="control">
        Browse releases
      </a>
    </div>
  );
}

export function Preview({ screen, eager = false, video = false }) {
  if (video && screen.video) {
    return (
      <video
        src={screen.video}
        poster={screen.poster ?? screen.src}
        width="476"
        height={screen.videoHeight ?? 1000}
        muted
        loop
        playsInline
        preload={eager ? 'auto' : 'metadata'}
        role="img"
        aria-label={screen.alt}
        data-preview-video
        ref={(el) => { if (el) el.muted = true; }}
      />
    );
  }
  return <img src={screen.src} alt={screen.alt} loading={eager ? 'eager' : 'lazy'} width="1080" height="2384" />;
}

export function ScreenColumns({ title, screens }) {
  return (
    <section className="inner">
      <h2>{title}</h2>
      <div className="columns" data-motion-stagger>
        {screens.map(screen => (
          <figure key={screen.src} data-motion-item>
            <div className="panel"><Preview screen={screen} /></div>
            <figcaption>{screen.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Spotlight({ feature, screen, logoSrc, children }) {
  return (
    <section className="inner spotlight" id={feature.id} tabIndex={-1}>
      <div className="panel">
        {screen ? <Preview screen={screen} /> : <img src={logoSrc} alt="SoNara" loading="lazy" width="1024" height="1024" />}
      </div>
      <div className="copy">
        <p className="eyebrow">{feature.eyebrow}</p>
        <h2>{feature.title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Detail({ screen, title, children }) {
  return (
    <article>
      <div className="panel"><Preview screen={screen} /></div>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}
