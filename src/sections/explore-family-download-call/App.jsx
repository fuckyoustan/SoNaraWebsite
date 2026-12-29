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
        <Preview screen={screenshots[2]} />
        <Preview screen={screenshots[0]} />
        <Preview screen={screenshots[1]} />
      </div>
    </section>
  );
}
