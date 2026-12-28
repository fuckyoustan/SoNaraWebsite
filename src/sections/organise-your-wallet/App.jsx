import { Detail } from '../../components/site/SectionParts.jsx';

export default function App({ screenshots }) {
  return (
    <div className="inner details">
      <Detail screen={screenshots[4]} title="Saved videos and playlists">
        Find a video in your history, save it for later, or add it to a playlist alongside your favorites.
      </Detail>
    </div>
  );
}
