import { Icon } from "./Icons";
import { capabilities } from "@/data/content";

export default function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <div>
          <span className="tag label">About</span>
          <p className="big">
            AI/ML engineer turning business problems into <em>production-ready</em> intelligent products across sales, education and healthcare.
          </p>
          <p className="sub">
            I work end to end: requirement gathering with clients, evaluating emerging models and services, engineering the workflow, and tuning performance through model integration, retrieval strategy and backend development. B.Tech in Computer Science, KMEA Engineering College, 2024.
          </p>
        </div>
        <div className="caps">
          {capabilities.map((c) => (
            <div key={c.t} className="cap">
              <i><Icon name={c.icon} size={26} /></i>
              <div><b>{c.t}</b><span>{c.d}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
