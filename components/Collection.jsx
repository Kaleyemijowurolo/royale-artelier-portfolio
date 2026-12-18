import PhotoButton from './PhotoButton';

const themeClass = { dark: 'dark', light: 'light', deep: 'dark deep' };
// Placeholder sizes so the page doesn't jump while photos load.
const defaultSize = { portrait: [1200, 1800], classic: [1200, 1600] };

export default function Collection({ collection: c }) {
  return (
    <section className={`band ${themeClass[c.theme] || 'dark'}`} id={c.id}>
      <div className="in">
        <div className="sechead">
          <h2><span className="yr">{c.label}</span>{c.name}</h2>
          <p className="lede">{c.intro}</p>
        </div>
        {c.looks.map((look, i) => (
          <div className="look" key={look.name}>
            <div>
              <div className="n">Look {i + 1}</div>
              <h3>{look.name}</h3>
              <p>{look.description}</p>
            </div>
            <div className={`strip ${c.shape}`}>
              {look.photos.map((p) => {
                const [w, h] = p.width ? [p.width, p.height] : defaultSize[c.shape] || defaultSize.portrait;
                return <PhotoButton key={p.file} src={`/images/${p.file}`} alt={p.alt} width={w} height={h} />;
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
