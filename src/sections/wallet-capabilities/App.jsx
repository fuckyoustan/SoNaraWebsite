export default function App({ features }) {
  return (
    <section className="inner capabilities-grid" id="features" tabIndex={-1} aria-label="SoNara features">
      {features.map(feature => (
        <article key={feature.id}>
          <h2>{feature.eyebrow}</h2>
          <p>{feature.description}</p>
        </article>
      ))}
    </section>
  );
}
