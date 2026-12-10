import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ p }) {
  // Cursor-follow glow: responds to the visitor's pointer only.
  const track = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const links = [
    ["Live demo", p.live],
    ["GitHub", p.repo],
  ].filter(([, href]) => href);

  return (
    <article
      onMouseMove={track}
      style={{
        backgroundImage:
          "radial-gradient(340px circle at var(--x, 50%) var(--y, 0%), rgba(205,180,126,.10), transparent 70%)",
      }}
      className={`flex flex-col rounded-2xl border border-line bg-panel p-7 transition duration-300 hover:-translate-y-1 hover:border-ochre/50 ${
        p.featured ? "md:col-span-2 md:p-10" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className={`font-display ${p.featured ? "text-4xl" : "text-2xl"}`}>{p.title}</h3>
        {p.status && (
          <span className="shrink-0 rounded-full border border-ochre/40 px-3 py-1 text-xs text-ochre">{p.status}</span>
        )}
      </div>
      <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">{p.blurb}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{s}</li>
        ))}
      </ul>
      {links.length > 0 && (
        <div className="mt-8 flex gap-6 text-sm">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${label}: ${p.title}`}
              className="inline-flex items-center gap-1 text-ochre underline-offset-4 hover:underline"
            >
              {label} <ArrowUpRight size={16} aria-hidden />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
