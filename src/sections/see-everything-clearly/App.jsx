import { Detail } from '../../components/site/SectionParts.jsx';

export default function App({ screenshots }) {
  return (
    <div className="inner details">
      <Detail screen={screenshots[2]} title="Themes and OLED black">
        Choose from eleven themes. Switch to OLED black for a true black background, or try Ocean Blue or Purple Nebula.
      </Detail>
    </div>
  );
}
