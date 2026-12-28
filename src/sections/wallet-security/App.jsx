import { Spotlight } from '../../components/site/SectionParts.jsx';

export default function App({ features, logoSrc }) {
  return (
    <Spotlight feature={features[4]} logoSrc={logoSrc}>
      <p>You can watch videos and listen to music without a Google account. Your history and preferences stay on your phone.</p>
      <ul>
        <li>No account required</li>
        <li>Export your data</li>
        <li>Delete your data</li>
      </ul>
    </Spotlight>
  );
}
