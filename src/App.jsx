import { MotionConfig, motion } from "motion/react";
import { Mail } from "lucide-react";
import CodeBackdrop from "./components/CodeBackdrop.jsx";
import Nav from "./components/Nav.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import { profile, projects, concepts, skills } from "./data.js";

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

const ext = { target: "_blank", rel: "noreferrer" };

export default function App() {
  const { name, title, email, github, linkedin, location, degree, institution } = profile;
  const facts = [
    ["Based in", location],
    ["Role", title],
    ["Degree", degree],
    ["University", institution],
    ["Status", "Open to junior roles, remote or international"],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <CodeBackdrop />
      <Nav name={name} />
      <main id="top">
        <section className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-6 pb-16 pt-32">
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.14 } } }}>
            <motion.p variants={rise} className="mb-8 flex items-center gap-3 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-ochre" aria-hidden />
              {title}, {location}
            </motion.p>
            <motion.h1 variants={rise} className="max-w-[16ch] font-display text-5xl leading-[1.04] sm:text-7xl md:text-8xl">
              I build web interfaces that feel considered.
            </motion.h1>
            <motion.p variants={rise} className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted">
              I&rsquo;m {name}, a software engineering graduate who builds React front ends and Node.js REST APIs, with a focus on clean type and layouts that hold up on a phone.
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
              <p>I hold a {degree} from {institution} and I&rsquo;m looking for my first engineering role, where I can learn from experienced teammates and ship work that people use.</p>
              <p>My projects so far cover React interfaces and Node.js and Express REST APIs. I&rsquo;m most drawn to the part of software people actually touch: readable type, sensible structure and animation that explains what changed.</p>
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
          <h3 className="mb-2 mt-20 font-display text-2xl">Concepts in development</h3>
          <p className="mb-8 max-w-[56ch] text-muted">Ideas I&rsquo;ve explored but not yet published as working projects.</p>
          <div className="grid gap-6 md:grid-cols-2">
            {concepts.map((p) => <ProjectCard key={p.title} p={p} />)}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <p className="mb-6 text-sm text-muted">Used in my projects</p>
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            {Object.entries(skills.used).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-4 border-b border-line pb-3 font-display text-xl">{group}</h3>
                <ul className="space-y-2 text-muted">
                  {items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-14 rounded-2xl border border-line bg-panel p-6">
            <p className="text-sm text-muted">Also worked with, still building proficiency</p>
            <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
              {skills.developing.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        </Section>

        <Section id="education" title="Education and experience">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-panel p-7">
              <h3 className="font-display text-2xl">{degree}</h3>
              <p className="mt-1 text-sm text-muted">{institution}</p>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-muted">A degree in software engineering, applied in hands-on JavaScript, React and Node.js projects.</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-7">
              <h3 className="font-display text-2xl">Professional experience</h3>
              <p className="mt-1 text-sm text-muted">Seeking a first role</p>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-muted">I&rsquo;m starting my career. The projects above are the best record of how I work.</p>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Let&rsquo;s talk">
          <p className="mb-6 max-w-[48ch] text-lg text-muted">If you&rsquo;re hiring for a junior engineering role or have a project in mind, send me an email.</p>
          <a href={`mailto:${email}`} className="inline-flex items-center gap-3 break-all font-display text-2xl underline decoration-ochre underline-offset-8 sm:text-4xl">
            <Mail className="shrink-0" aria-hidden /> {email}
          </a>
          <p className="mt-8 flex gap-6 text-muted">
            <a className="hover:text-ivory" href={linkedin} {...ext}>LinkedIn</a>
            <a className="hover:text-ivory" href={github} {...ext}>GitHub</a>
          </p>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        &copy; {new Date().getFullYear()} {name}
      </footer>
    </MotionConfig>
  );
}
