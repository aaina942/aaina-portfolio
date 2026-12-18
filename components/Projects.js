import Cover from "./Covers";
import Rich from "./Rich";
import SectionHead from "./SectionHead";
import { projects } from "@/data/content";

function ProjectCard({ p }) {
  return (
    <article className={`pj${p.wide ? " wide" : ""}`}>
      <div className="cover">
        <Cover id={p.id} />
        <div className="metric">
          <b className={p.metric.length > 4 ? "long" : undefined}>{p.metric}</b>
          <span>{p.metricText}</span>
        </div>
      </div>
      <div className="body">
        <div>
          <h3>{p.name}</h3>
          <p className="kind">{p.kind}</p>
          <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
        <ul>{p.bullets.map((b) => <li key={b}><Rich text={b} /></li>)}</ul>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="tight">
      <div className="wrap">
        <SectionHead label="Selected work" title="Things I've built" sub="Five AI products, each shipped against a real business need." />
        <div className="projects">
          {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
