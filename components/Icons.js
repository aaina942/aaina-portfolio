const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };

export function Icon({ name, size = 24 }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true };
  switch (name) {
    case "agent":
      return <svg {...p} {...line}><path d="M12 3v3M8 21h8M6 8h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z" /><circle cx="9" cy="13" r="1.2" /><circle cx="15" cy="13" r="1.2" /></svg>;
    case "voice":
      return <svg {...p} {...line}><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" /></svg>;
    case "tune":
      return <svg {...p} {...line}><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
    case "eye":
      return <svg {...p} {...line}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>;
    case "ui":
      return <svg {...p} {...line}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M9 9v11" /></svg>;
    case "arrow":
      return <svg {...p} {...line} strokeWidth={2}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case "download":
      return <svg {...p} {...line} strokeWidth={2}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>;
    case "mail":
      return <svg {...p} {...line} strokeWidth={2}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>;
    case "github":
      return <svg {...p} fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>;
    case "linkedin":
      return <svg {...p} fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v5.43h-4v-4.82c0-1.15-.02-2.63-1.6-2.63-1.61 0-1.85 1.25-1.85 2.55v4.9h-4v-11Z" /></svg>;
    default:
      return null;
  }
}
