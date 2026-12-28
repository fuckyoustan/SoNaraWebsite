import { Spotlight } from '../../components/site/SectionParts.jsx';

export default function App({ features, screenshots }) {
  return (
    <Spotlight feature={features[1]} screen={screenshots[2]}>
      <p>Choose the next track, follow synchronized lyrics, or let the music play while you use another app.</p>
      <ul>
        <li>Album artwork</li>
        <li>Queue controls</li>
        <li>Background playback</li>
        <li>Mini player</li>
      </ul>
    </Spotlight>
  );
}
