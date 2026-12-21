export default function App({ features }) {
  const recommendation = features.find((feature) => feature.id === 'recommendations');
  const privacy = features.find((feature) => feature.id === 'privacy');
  const library = features.find((feature) => feature.id === 'library');
  const facts = [
    { id: 'local-recommendations', eyebrow: '01 / RECOMMENDATIONS', title: 'Learned on your device', description: recommendation?.description },
    { id: 'private-data', eyebrow: '02 / YOUR DATA', title: 'Keep your data close', description: privacy?.description },
    { id: 'personal-library', eyebrow: '03 / YOUR LIBRARY', title: 'Return to what you love', description: library?.description },
  ].filter((fact) => fact.description);

  return (
    <section className="privacy-principles" aria-labelledby="privacy-principles-title">
      <div className="privacy-principles-heading">
        <p className="eyebrow">No account. No remote profile.</p>
        <h2 id="privacy-principles-title">Your media stays personal.</h2>
        <p>SoNara keeps recommendations and your library on your Android device.</p>
      </div>
      <div className="privacy-principles-grid" data-motion-stagger>
        {facts.map((fact) => (
          <article className="principle-card" key={fact.id} data-motion-item>
            <span className="principle-index">{fact.eyebrow}</span>
            <h3>{fact.title}</h3>
            <p>{fact.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
