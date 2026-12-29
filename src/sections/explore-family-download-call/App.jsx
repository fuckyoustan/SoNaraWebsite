import { DownloadActions, Preview } from '../../components/site/SectionParts.jsx';

export default function App({ config, screenshots }) {
  return (
    <section className="inner" id="download" tabIndex={-1}>
      <div>
        <h2>SoNara for Android</h2>
        <p>{config.description}</p>
        <p className="android-version">{config.androidRequirement}</p>
        <DownloadActions config={config} closing />
      </div>
      <div className="screens" aria-hidden="true">
        {[screenshots[2], screenshots[0], screenshots[1]].map(screen => (
          <div className="phone" key={screen.src}>
            <Preview screen={screen} video />
          </div>
        ))}
      </div>
    </section>
  );
}
