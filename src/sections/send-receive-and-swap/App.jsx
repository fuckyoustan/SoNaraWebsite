import { ScreenColumns } from '../../components/site/SectionParts.jsx';

export default function App({ screenshots }) {
  return <ScreenColumns title="Video, music and Shorts." screens={[screenshots[1], screenshots[2], screenshots[5]]} />;
}
