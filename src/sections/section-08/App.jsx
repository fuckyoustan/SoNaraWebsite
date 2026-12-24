const featureOrder = ['video', 'music', 'library'];

export default function App({ features, config }) {
  const stories = featureOrder.map((id) => features.find((feature) => feature.id === id)).filter(Boolean);

  return (
    <section className="media-story" aria-labelledby="media-story-title">
      <div className="media-story-heading">
        <p className="eyebrow">Your watchlist, your queue, your place</p>
        <h2 id="media-story-title">One home for what you watch and hear.</h2>
        <p>{config.description}</p>
      </div>
      <div className="media-story-list" data-motion-stagger>
        {stories.map((story, index) => (
          <article className="media-story-item" key={story.id} data-motion-item>
            <span className="story-number">{String(index + 1).padStart(2, '0')}</span>
            <div className="story-copy">
              <p className="story-eyebrow">{story.eyebrow}</p>
              <h3>{story.title}</h3>
              <p>{story.description}</p>
            </div>
          </article>
        ))}
      </div>
      <a className="story-download" data-download-url={config.primaryDownloadUrl} href={config.primaryDownloadUrl} data-motion-hover="control">Explore SoNara <span aria-hidden="true">↗</span></a>
    </section>
  );
}