import { Preview } from '../../components/site/SectionParts.jsx';

export default function App({ config, release, downloadOptions, screenshots, logoSrc }) {
  const [builds, source] = downloadOptions;
  return (
    <section className="inner" id="project">
      <h2>SoNara on GitHub</h2>
      <div className="posts">
        <article>
          <div className="panel"><img src={logoSrc} alt="" loading="lazy" width="1024" height="1024" /></div>
          <p className="meta">{release ? `${release.version} · ${release.date}` : builds.meta}</p>
          <h3><a href={config.releasesUrl}>{builds.label}</a></h3>
          <p>{builds.description}</p>
        </article>
        <article>
          <div className="panel"><Preview screen={screenshots[0]} /></div>
          <p className="meta">{source.meta}</p>
          <h3><a className="download-source" href={source.href}>{source.label}</a></h3>
          <p>{source.description}</p>
        </article>
      </div>
    </section>
  );
}
