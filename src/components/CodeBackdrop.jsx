import { useEffect, useRef } from "react";

const SNIPPETS = [
  "const app = express();",
  "app.get('/api/tasks', getTasks);",
  "res.status(200).json(tasks);",
  "await fetch('/api/tasks');",
  "const [tasks, setTasks] = useState([]);",
  "useEffect(() => { load(); }, []);",
  "<Dashboard tasks={tasks} />",
  "export default function App() {}",
  "npm run build",
  "git commit -m 'ship it'",
  "git push origin main",
  "node server.js",
  "return <Portfolio />;",
];

export default function CodeBackdrop() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, last = 0, items = [];

    const make = (spread) => {
      const depth = Math.random(); // 0 = far, 1 = near
      return {
        text: SNIPPETS[(Math.random() * SNIPPETS.length) | 0],
        x: Math.random() * w * 0.9 - 20,
        y: spread ? Math.random() * h : h + 20,
        size: 11 + depth * 5,
        speed: 6 + depth * 14, // pixels per second
        alpha: 0.05 + depth * 0.1,
      };
    };

    const setup = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      items = Array.from({ length: w < 640 ? 14 : 28 }, () => make(true));
    };

    const draw = (t) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.textBaseline = "top";
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!reduce) it.y -= it.speed * dt;
        if (it.y < -30) items[i] = make(false);
        ctx.font = `${it.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = `rgba(205,180,126,${it.alpha})`;
        ctx.fillText(it.text, it.x, it.y);
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onResize = () => {
      // Ignore height-only changes (mobile address bar) to avoid flicker.
      if (window.innerWidth !== w) setup();
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    setup();
    last = performance.now();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 -z-10" />;
}
