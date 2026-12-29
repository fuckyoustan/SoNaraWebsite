import { Detail } from '../../components/site/SectionParts.jsx';

export default function App({ screenshots }) {
  return (
    <Detail screen={screenshots[4]} title="Saved videos and playlists">
      Find a video in your history, save it for later, or add it to a playlist alongside your favorites.
    </Detail>
  );
}
