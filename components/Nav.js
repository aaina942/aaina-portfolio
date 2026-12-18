const links = [
  { href: "#about", label: "About", optional: true },
  { href: "#projects", label: "Work" },
  { href: "#skills", label: "Skills", optional: true },
  { href: "#hire", label: "Services", optional: true },
];

export default function Nav() {
  return (
    <nav aria-label="Main">
      <div className="pill">
        <a className="me" href="#top">aaina.</a>
        {links.map((l) => (
          <a key={l.href} href={l.href} className={l.optional ? "o" : undefined}>{l.label}</a>
        ))}
        <a className="hire" href="#contact">Hire me</a>
      </div>
    </nav>
  );
}
