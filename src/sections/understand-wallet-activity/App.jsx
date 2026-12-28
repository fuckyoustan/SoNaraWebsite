import { Spotlight } from '../../components/site/SectionParts.jsx';

export default function App({ features, screenshots }) {
  return (
    <Spotlight feature={features[2]} screen={screenshots[3]}>
      <p>FlowNeuro uses the videos you watch and the music you play to build your taste profile on your phone.</p>
      <ul>
        <li>Listening history</li>
        <li>Viewing patterns</li>
        <li>On-device recommendations</li>
      </ul>
    </Spotlight>
  );
}
