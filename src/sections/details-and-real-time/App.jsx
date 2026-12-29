import { Detail } from '../../components/site/SectionParts.jsx';

export default function App({ screenshots }) {
  return (
    <Detail screen={screenshots[1]} title="Picture-in-picture">
      Keep a video playing in a small window while you check a message or switch to another app.
    </Detail>
  );
}
