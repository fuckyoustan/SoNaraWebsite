import { Detail } from '../../components/site/SectionParts.jsx';

export default function App({ screenshots }) {
  return (
    <Detail screen={screenshots[0]} title="SponsorBlock and DeArrow">
      Skip sponsored segments with SponsorBlock. DeArrow replaces clickbait titles and thumbnails with alternatives from the community.
    </Detail>
  );
}
