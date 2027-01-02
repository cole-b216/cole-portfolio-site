import Media from "@/components/Media";
import Slideshow from "@/components/Slideshow";
import { experience } from "@/data/experience";
import { about } from "@/data/about";


export default function AboutPage() {
  return (
    <>
      <div className="split">
        <div>
          <h1>{about.headline}</h1>
          {about.paragraphs.map((p) => (
            <p key={p} className="intro">
              {p}
            </p>
          ))}
          <dl>
            {Object.entries(about.facts).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="portrait">
          <Media src={about.photo} alt="portrait" />
        </div>
      </div>
      <section className="split">
        <div>
          <h2>Experience</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.dates}>
                <p className="muted">
                  {e.dates}, {e.type.toLowerCase()}
                </p>
                <h3>{e.role}</h3>
                <p>{e.place}</p>
                <p>{e.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <Slideshow slides={about.slides} />
      </section>
      <section>
        <h2>Games in rotation</h2>
        <ul className="four">
          {about.games.map((g) => (
            <li key={g.title}>
              <Media src={g.image} alt={g.title} />
              {g.title}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
