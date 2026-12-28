import { Spotlight } from '../../components/site/SectionParts.jsx';

export default function App({ features, screenshots }) {
  return (
    <Spotlight feature={features[0]} screen={screenshots[1]}>
      <p>Skip to a chapter or use gestures to control playback. Download a video to watch later.</p>
      <ul>
        <li>Chapters</li>
        <li>Playback gestures</li>
        <li>Picture-in-picture</li>
      </ul>
    </Spotlight>
  );
}
