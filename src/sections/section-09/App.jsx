const featureOrder = ['video', 'music', 'recommendations', 'library'];

export default function App({ features, config, logoSrc }) {
  const nodes = featureOrder.map((id) => features.find((feature) => feature.id === id)).filter(Boolean);

  return (
    <section className="feature-map-section" aria-labelledby="feature-map-title">
      <header className="feature-map-heading">
        <p className="eyebrow">Made for everyday watching and listening</p>
        <h2 id="feature-map-title">The things you come back to, in one place.</h2>
      </header>
      <div className="feature-map" data-motion-stagger>
        <svg className="map-connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 50 50 12M50 50 15 50M50 50 85 50M50 50 50 88" />
        </svg>
        {nodes.map((feature, index) => (
          <article className={`map-node map-node-${index + 1}`} key={feature.id} data-motion-item>
            <span>{String(index + 1).padStart(2, '0')} / {feature.eyebrow}</span>
            <h3>{feature.title}</h3>
          </article>
        ))}
        <div className="map-core" data-motion-item>
          <img src={logoSrc} alt="" width="1024" height="1024" />
          <strong>{config.name}</strong>
          <span>A private Android client</span>
        </div>
      </div>
    </section>
  );
}