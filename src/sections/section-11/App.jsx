export default function App({ config, downloadOptions }) {
  const source = downloadOptions.find((option) => !option.primary);

  return (
    <section className="download-invitation" id="download" aria-labelledby="download-invitation-title">
      <div className="download-invitation-content">
        <p className="eyebrow">Take it with you</p>
        <h2 id="download-invitation-title">Stay for the music.<br /><em>Keep your privacy.</em></h2>
        <p>SoNara is free and open source, with recommendations that stay on your Android device.</p>
        <div className="download-invitation-actions">
          <a className="download-primary" href={config.primaryDownloadUrl} data-motion-hover="control">Browse releases</a>
          <a className="download-source" href={source?.href ?? config.repositoryUrl} data-motion-hover="control">Read the source</a>
        </div>
      </div>
    </section>
  );
}
