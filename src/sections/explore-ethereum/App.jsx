import { Preview } from '../../components/site/SectionParts.jsx';

export default function App({ screenshots }) {
  const panels = [
    [0, 'Home feed', 'Pick up a video where you left off.'],
    [2, 'Music', 'Follow the lyrics as the track plays.'],
    [1, 'Video', 'Jump straight to a chapter.'],
    [4, 'Library', 'Keep playlists and downloads together.'],
    [3, 'Your taste', 'See what shapes your recommendations.'],
  ];
  return (
    <section className="inner explore">
      <h2>Inside SoNara</h2>
      <div className="grid" data-motion-stagger>
        {panels.map(([index, title, description]) => (
          <figure key={title} data-motion-item>
            <div><Preview screen={screenshots[index]} /></div>
            <figcaption><strong>{title}</strong>{description}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
