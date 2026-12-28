import { ScreenColumns } from '../../components/site/SectionParts.jsx';

export default function App({ screenshots }) {
  return <ScreenColumns title="From your feed to your library." screens={[screenshots[0], screenshots[4], screenshots[3]]} />;
}
