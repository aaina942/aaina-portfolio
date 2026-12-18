// Illustrated project covers, drawn in a 1200x300 box and cropped from the left on narrow cards.

function Alis() {
  const bubbles = [
    { x: 40, y: 44, w: 250, light: true, text: "Hi! Exploring AI for your team?" },
    { x: 150, y: 112, w: 230, light: false, text: "Yes, for our sales funnel" },
    { x: 40, y: 180, w: 270, light: true, text: "Great, a 2-minute readiness check" },
  ];
  return (
    <>
      <rect width="1200" height="300" fill="#2643ff" />
      <circle cx="1000" cy="-40" r="260" fill="#4560ff" />
      <circle cx="620" cy="260" r="90" fill="#4560ff" />
      <circle cx="80" cy="340" r="160" fill="#1b33d6" />
      <g fontFamily="Inter, sans-serif" fontSize="15">
        {bubbles.map((b) => (
          <g key={b.text}>
            <rect x={b.x} y={b.y} width={b.w} height="54" rx="18" fill={b.light ? "#fff" : "#0e0e12"} />
            <text x={b.x + 20} y={b.y + 32} fill={b.light ? "#0e0e12" : "#fff"}>{b.text}</text>
          </g>
        ))}
      </g>
    </>
  );
}

function Convexa() {
  const bars = Array.from({ length: 110 }, (_, i) => {
    const h = 10 + Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.13)) * 170 * Math.max(0.15, 1 - i / 140);
    return { x: 30 + i * 10.6, h, o: 0.35 + 0.65 * Math.abs(Math.sin(i * 0.3)) };
  });
  return (
    <>
      <rect width="1200" height="300" fill="#0e0e12" />
      <circle cx="900" cy="60" r="230" fill="#1c1c26" />
      <g fill="#ff6a4d">
        {bars.map((b, i) => (
          <rect key={i} x={b.x.toFixed(1)} y={(150 - b.h / 2).toFixed(1)} width="4" height={b.h.toFixed(1)} rx="2" opacity={b.o.toFixed(2)} />
        ))}
      </g>
    </>
  );
}

function Edu() {
  const nodes = [[90, 80, 12], [220, 150, 16], [360, 70, 11], [480, 160, 14], [300, 240, 12], [120, 220, 10]];
  return (
    <>
      <rect width="1200" height="300" fill="#ffd8cc" />
      <circle cx="700" cy="40" r="170" fill="#ffc2b0" />
      <g stroke="#0e0e12" strokeWidth="2" fill="none" opacity=".55">
        <path d="M90 80 220 150 360 70 480 160M220 150 300 240 480 160M90 80 120 220 300 240" />
      </g>
      <g fill="#0e0e12">
        {nodes.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
      </g>
      <circle cx="220" cy="150" r="30" fill="none" stroke="#ff6a4d" strokeWidth="3" />
    </>
  );
}

function Med() {
  const lines = [
    { y: 46, who: "Doctor", c: "#2643ff", w: 250, o: 0.7, tw: 64 },
    { y: 96, who: "Patient", c: "#ff6a4d", w: 200, o: 0.5, tw: 70 },
    { y: 146, who: "Doctor", c: "#2643ff", w: 290, o: 0.7, tw: 64 },
  ];
  return (
    <>
      <rect width="1200" height="300" fill="#d9e0ff" />
      <circle cx="720" cy="320" r="200" fill="#c4cffd" />
      <g fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600">
        {lines.map((l) => (
          <g key={l.y}>
            <rect x="40" y={l.y} width={l.tw} height="26" rx="13" fill={l.c} />
            <text x="52" y={l.y + 18} fill="#fff">{l.who}</text>
            <rect x={l.tw + 56} y={l.y + 8} width={l.w} height="10" rx="5" fill="#0e0e12" opacity={l.o} />
          </g>
        ))}
        <rect x="40" y="200" width="330" height="62" rx="16" fill="#fff" />
        <text x="58" y="227" fill="#0e0e12">Clinical summary</text>
        <rect x="58" y="240" width="220" height="8" rx="4" fill="#0e0e12" opacity=".3" />
      </g>
    </>
  );
}

function Derm() {
  const tiles = Array.from({ length: 10 }, (_, i) => ({ i, x: 40 + (i % 5) * 72, y: 50 + Math.floor(i / 5) * 92, r: 10 + ((i * 7) % 9) }));
  return (
    <>
      <rect width="1200" height="300" fill="#ff6a4d" />
      <circle cx="60" cy="0" r="160" fill="#ff8166" />
      <circle cx="1050" cy="300" r="200" fill="#ff8166" />
      {tiles.map((t) => {
        const hit = t.i === 3;
        return (
          <g key={t.i}>
            <rect x={t.x} y={t.y} width="60" height="78" rx="14" fill={hit ? "#0e0e12" : "#fff"} opacity={hit ? 1 : 0.9} />
            <circle cx={t.x + 30} cy={t.y + 34} r={t.r} fill={hit ? "#ff6a4d" : "#e8b8a4"} />
          </g>
        );
      })}
    </>
  );
}

const covers = { alis: Alis, convexa: Convexa, edu: Edu, med: Med, derm: Derm };

export default function Cover({ id }) {
  const Art = covers[id];
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
      {Art ? <Art /> : null}
    </svg>
  );
}
