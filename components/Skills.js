import SectionHead from "./SectionHead";
import { skills } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="tight">
      <div className="wrap">
        <SectionHead label="Toolkit" title="Skills and stack" />
        <div className="skills">
          {skills.map(([group, list]) => (
            <div key={group} className="sk">
              <h3>{group}</h3>
              <div className="chips">{list.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
