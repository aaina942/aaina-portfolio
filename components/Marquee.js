import { marquee } from "@/data/content";

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marq" aria-hidden="true">
      <div className="track">
        {items.map((s, i) => <span key={i}>{s}</span>)}
      </div>
    </div>
  );
}
