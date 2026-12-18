import Image from "next/image";
import Clock from "./Clock";
import { Icon } from "./Icons";
import { profile, stats } from "@/data/content";
import portrait from "@/public/aaina.jpg";

export default function Hero() {
  return (
    <div className="wrap bento">
      <div className="b intro">
        <div className="tags">
          <span className="tag"><i className="dot" />Available for new opportunities</span>
          <span className="tag">{profile.role}</span>
        </div>
        <h1>Aaina<br />Akbar</h1>
        <div className="intro-foot">
          <p className="role">
            I design and ship <b>generative and agentic AI</b> that talks, reasons and acts, from sales assistants to real-time voice agents.
          </p>
          <div className="btns">
            <a className="btn solid" href="#projects">View work <Icon name="arrow" size={18} /></a>
            <a className="btn" href={profile.resume} download>Resume <Icon name="download" size={18} /></a>
          </div>
        </div>
      </div>

      <div className="b photo">
        <Image src={portrait} alt="Portrait of Aaina Akbar" fill priority sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 33vw" placeholder="blur" />
        <span className="tag"><i className="dot" />{profile.location} · <Clock /></span>
      </div>

      {stats.map((s) => (
        <div key={s.k} className={`b small ${s.tone}`}>
          <div className="k">{s.k}</div>
          <div className="v">{s.v}</div>
          <div className="n">{s.n}</div>
        </div>
      ))}

      <div className="b small">
        <div className="k">Find me</div>
        <div className="socials">
          <a className="ico" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" size={20} /></a>
          <a className="ico" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={20} /></a>
          <a className="ico" href="#contact" aria-label="Email"><Icon name="mail" size={20} /></a>
        </div>
        <div className="n">GitHub, LinkedIn, email</div>
      </div>
    </div>
  );
}
