import SectionHead from "./SectionHead";
import { services } from "@/data/content";

export default function Services() {
  return (
    <section id="hire" className="tight">
      <div className="wrap">
        <SectionHead label="Services" title="Ways to work together" sub="Hiring, building a product or pitching AI to your own clients? Here's how I can help." />
        <div className="offers">
          {services.map((s) => (
            <article key={s.title} className={`of${s.featured ? " feat" : ""}`}>
              <h3>{s.title}</h3>
              <p className="who">{s.who}</p>
              <ul>{s.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              <a className="btn" href={s.cta.href} download={s.cta.download || undefined}>{s.cta.label}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
