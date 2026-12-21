export default function App({ features }) {
  const privacy = features.find((feature) => feature.id === 'privacy');
  const recommendations = features.find((feature) => feature.id === 'recommendations');
  const screenshot = recommendations?.screenshot ?? privacy?.screenshot;

  return (
    <section className="privacy-story" id="privacy" aria-labelledby="privacy-story-title">
      <div className="privacy-copy">
        <p className="eyebrow">Your device. Your call.</p>
        <h2 id="privacy-story-title">Your habits belong to you.</h2>
        <p>{privacy?.description}</p>
        <p>{recommendations?.description}</p>
        <a href="#download" className="privacy-link" data-motion-hover="control">Explore SoNara <span aria-hidden="true">↗</span></a>
      </div>
      {screenshot && (
        <figure className="privacy-screen">
          <div className="privacy-screen-frame"><img src={screenshot} alt="SoNara recommendation profile stored on the device" loading="lazy" /></div>
          <figcaption><span>ON DEVICE</span><span>Recommendations stay local</span></figcaption>
        </figure>
      )}
      <div className="privacy-index" aria-hidden="true">01 — PRIVATE BY DESIGN</div>
    </section>
  );
}
