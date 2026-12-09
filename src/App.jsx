import { MotionConfig, motion } from "motion/react";
import Nav from "./components/Nav.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import { profile, projects, skills } from "./data.js";

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } },
};

const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-5xl px-6 py-24">
    <h2 className="mb-12 font-display text-3xl sm:text-4xl">{title}</h2>
    {children}
  </section>
);

export default function App() {
  const { name, email, github, linkedin, location, education } = profile;
  const facts = [
    ["Based in", location],
    ["Focus", "Front-end, React"],
    ["Education", education],
    ["Status", "Open to junior roles"],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <Nav name={name} />
      <main id="top">
        <section className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-6 pb-16 pt-32">
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.14 } } }}>
            <motion.p variants={rise} className="mb-8 flex items-center gap-3 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-ochre" aria-hidden />
              Junior software engineer, {location}
            </motion.p>
            <motion.h1 variants={rise} className="max-w-[16ch] font-display text-5xl leading-[1.04] tracking-tight sm:text-7xl md:text-8xl">
              I build web interfaces that feel considered.
            </motion.h1>
            <motion.p variants={rise} className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted">
              I&rsquo;m {name}, a recent graduate who ships React apps with clean type, fast load times and layouts that hold up on a phone.
            </motion.p>
            <motion.div variants={rise} className="mt-10 flex flex-wrap gap-4">
              <a href="#work" className="rounded-full bg-ochre px-6 py-3 font-medium text-ink transition hover:brightness-110">See my work</a>
              <a href="#contact" className="rounded-full border border-line px-6 py-3 transition hover:border-ochre/60">Get in touch</a>
            </motion.div>
          </motion.div>
        </section>

        <Section id="about" title="About">
          <div className="grid gap-12 md:grid-cols-[1fr_300px]">
            <div className="max-w-[58ch] space-y-5 text-lg leading-[1.75] text-muted">
              <p>I just finished my degree and I&rsquo;m looking for a first engineering role where I can keep learning from experienced teammates.</p>
              <p>I like the part of software people actually touch: the interface. I care about readable type, sensible structure and animation that explains what changed instead of decorating the page.</p>
            </div>
            <dl className="divide-y divide-line self-start rounded-2xl border border-line bg-panel px-6">
              {facts.map(([k, v]) => (
                <div key={k} className="py-4">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="mt-1">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="work" title="Selected work">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => <ProjectCard key={p.title} p={p} />)}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-10 sm:grid-cols-3">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-4 border-b border-line pb-3 font-display text-xl">{group}</h3>
                <ul className="space-y-2 text-muted">
                  {items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Let&rsquo;s talk">
          <p className="mb-6 max-w-[48ch] text-lg text-muted">If you&rsquo;re hiring for a junior front-end role or have a project in mind, send me an email.</p>
          <a href={`mailto:${email}`} className="break-all font-display text-3xl underline decoration-ochre underline-offset-8 sm:text-5xl">{email}</a>
          <p className="mt-8 flex gap-6 text-muted">
            <a className="hover:text-ivory" href={github} target="_blank" rel="noreferrer">GitHub</a>
            {linkedin && <a className="hover:text-ivory" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </p>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        &copy; {new Date().getFullYear()} {name}
      </footer>
    </MotionConfig>
  );
}
