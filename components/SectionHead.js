export default function SectionHead({ label, title, sub }) {
  return (
    <div className="head">
      <div>
        <span className="tag label">{label}</span>
        <h2>{title}</h2>
      </div>
      {sub ? <p className="sub flush">{sub}</p> : null}
    </div>
  );
}
