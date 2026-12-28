export default function App({ config }) {
  return (
    <section className="inner faq">
      <h2>Frequently asked questions</h2>
      <div>
        <details>
          <summary>Which Android versions does SoNara support?</summary>
          <p>SoNara runs on {config.androidRequirement}.</p>
        </details>
        <details>
          <summary>Do I need a Google account?</summary>
          <p>No. You can watch videos, listen to music and get recommendations without signing in.</p>
        </details>
        <details>
          <summary>Where can I get the APK?</summary>
          <p>Choose Download SoNara for the latest stable APK. Browse releases opens GitHub so you can choose a version yourself.</p>
        </details>
        <a href="#download">Get SoNara for Android</a>
      </div>
    </section>
  );
}
