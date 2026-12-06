import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ p }) {
  // Cursor-follow glow: responds to the visitor's pointer only.
  const track = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const links = [
    ["Live site", p.live],
    ["Source", p.repo],
  ].filter(([, href]) => href);

  return (
    <article
      onMouseMove={track}
      style={{
        backgroundImage:
          "radial-gradient(340px circle at var(--x, 50%) var(--y, 0%), rgba(216,162,74,.11), transparent 70%)",
      }}
      className={`flex flex-col rounded-2xl border border-line bg-panel p-7 transition duration-300 hover:-translate-y-1 hover:border-ochre/50 ${
        p.featured ? "md:col-span-2 md:p-10" : ""
      }`}
    >
      <h3 className={`font-display ${p.featured ? "text-4xl" : "text-2xl"}`}>{p.title}</h3>
      <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">{p.blurb}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{s}</li>
        ))}
      </ul>
      {links.length > 0 && (
        <div className="mt-8 flex gap-6 text-sm">
          {links.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ochre hover:underline underline-offset-4">
              {label} <ArrowUpRight size={16} aria-hidden />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
