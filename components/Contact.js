import CopyEmail from "./CopyEmail";
import { profile } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="tight">
      <div className="wrap">
        <div className="cta">
          <span className="tag glass"><i className="dot" />Replies within a couple of days</span>
          <h2>Let&apos;s build something intelligent.</h2>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="btns">
            <CopyEmail email={profile.email} />
            <a className="btn" href={profile.resume} download>Download resume</a>
          </div>
          <div className="cinfo">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/aaina942</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/aainaakbar</a>
            <span>{profile.phone}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
