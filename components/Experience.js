import { experience as x } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="tight">
      <div className="wrap">
        <div className="job">
          <div>
            <div className="co">
              <div className="logo">{x.initial}</div>
              <div><h3>{x.company}</h3><div className="muted">{x.place}</div></div>
            </div>
            <span className="when">{x.when}</span>
            <h3 className="job-title">{x.title}</h3>
            <p className="muted">{x.summary}</p>
          </div>
          <div className="rows">
            {x.work.map(([name, field]) => <div key={name}>{name}<span>{field}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
