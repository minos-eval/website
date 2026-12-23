'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { SiteContent } from '@/content/site';

const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const WHEEL_QUERY = '(min-width: 1000px) and (prefers-reduced-motion: no-preference)';

/** Scroll-driven behaviour shared by the page: reveals, the step wheel and the two-step feature sections. */
export function PageEffects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('on');
            reveal.unobserve(e.target);
          }
        }),
      { threshold: 0.25 },
    );
    document.querySelectorAll('[data-reveal]').forEach((s) => reveal.observe(s));

    const wheel = matchMedia(WHEEL_QUERY);
    const flow = document.getElementById('how')!;
    const rows = [...flow.querySelectorAll<HTMLElement>('.step')];
    const count = document.getElementById('cnt')!;
    const features = [...document.querySelectorAll<HTMLElement>('.sv')];
    const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
    const vars = (d: number, human: boolean) => {
      const a = Math.abs(d);
      return {
        '--y': Math.sign(d) * (Math.min(a, 1) * 8 + Math.max(a - 1, 0) * 4.5) + 'rem',
        '--s': String(Math.max(0.6, 1 - a * 0.16)),
        '--o': String(a > 2.6 ? 0 : Math.max(human ? 0.66 : 0.38, a < 1 ? 1 - a * 0.6 : 0.45 - (a - 1) * 0.05)),
        '--b': a < 0.5 ? '1' : '0',
        '--blur': Math.min(a, 3) * 0.9 + 'px',
      };
    };

    let queued = false;
    const paint = () => {
      queued = false;
      if (!wheel.matches) rows.forEach((r) => r.removeAttribute('style'));
      else {
        const travel = flow.offsetHeight - innerHeight;
        const p = travel > 0 ? clamp(-flow.getBoundingClientRect().top / travel, 0, 1) : 0;
        const pos = p * (rows.length - 1);
        rows.forEach((r, i) => {
          for (const [k, val] of Object.entries(vars(i - pos, r.hasAttribute('data-human')))) r.style.setProperty(k, val);
        });
        count.textContent = String(Math.round(pos) + 1).padStart(2, '0');
      }
      features.forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top < innerHeight * 0.8) sec.classList.add('on');
        if (!wheel.matches) {
          sec.classList.toggle('s1', r.top < innerHeight * 0.4);
          return;
        }
        const travel = sec.offsetHeight - innerHeight;
        sec.classList.toggle('s1', (travel > 0 ? -r.top / travel : 0) > 0.45);
      });
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(paint);
      }
    };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    wheel.addEventListener('change', queue);
    paint();
    return () => {
      reveal.disconnect();
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      wheel.removeEventListener('change', queue);
    };
  }, []);
  return null;
}

export function ThemeButton({ toLight, toDark }: { toLight: string; toDark: string }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  useEffect(() => setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'), []);
  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('minos-theme', next);
    } catch {}
    setTheme(next);
  };
  return (
    <button className="themebtn" type="button" onClick={flip} aria-label={theme === 'dark' ? toLight : toDark}>
      <svg viewBox="0 0 20 20" className="sun" aria-hidden="true">
        <circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 1.8v2.2M10 16v2.2M1.8 10H4M16 10h2.2M4.2 4.2l1.6 1.6M14.2 14.2l1.6 1.6M4.2 15.8l1.6-1.6M14.2 5.8l1.6-1.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 20 20" className="moon" aria-hidden="true">
        <path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

const Icon = ({ id }: { id: string }) => (
  <svg aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

/** Sample cases: pick a tab, run it, and the checks land one by one. */
export function Demo({ d, verdict }: { d: SiteContent['demo']; verdict: SiteContent['verdict'] }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(-1); // -1: not run yet; n: n checks shown; checks.length + 1: verdict shown
  const timers = useRef<number[]>([]);
  const kase = d.cases[index];
  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const run = (delay = 0) => {
    clear();
    const step = reduced() ? 0 : 450;
    setShown(0);
    for (let i = 1; i <= kase.checks.length + 1; i++) timers.current.push(window.setTimeout(() => setShown(i), delay + step * i));
  };
  useEffect(() => clear, []);
  const [picked, setPicked] = useState(0);
  const pick = (i: number) => {
    setIndex(i);
    setPicked((n) => n + 1);
  };
  // A tab choice runs the newly picked case once it has rendered.
  useEffect(() => {
    if (picked) run(reduced() ? 0 : 300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked]);
  const done = shown > kase.checks.length;
  return (
    <section className="demo" data-reveal>
      <div className="col">
        <div className="top2">
          <h2 className="display h2s">{d.title}</h2>
          <div className="tabs rv" style={{ '--d': 3 } as CSSProperties} role="group" aria-label={d.tabsLabel}>
            {d.cases.map((c, i) => (
              <button key={c.tab} type="button" aria-pressed={i === index} onClick={() => pick(i)}>
                {c.tab}
              </button>
            ))}
          </div>
        </div>
        <div className="grid3 rv" style={{ '--d': 5 } as CSSProperties}>
          <div>
            <h3>{d.conversation}</h3>
            <div className="chat">
              <p className="bub">{kase.question}</p>
              <p className="bub bot">{kase.answer}</p>
            </div>
          </div>
          <div>
            <h3>{d.calls}</h3>
            {kase.calls.map((c) => (
              <div key={c.call} className="call">
                <Icon id={c.ok ? 't-check' : 't-x'} />
                <code>{c.call}</code>
                <span>{c.result}</span>
              </div>
            ))}
          </div>
          <div className="vcard" aria-live="polite">
            <h3>{d.verdict}</h3>
            <div>
              {kase.checks.map((c, i) => (
                <div key={c.label} className={`chk${shown > i ? '' : ' wait'}`}>
                  <span>{c.label}</span>
                  <small>{c.by}</small>
                  <span className={`v ${c.ok ? 'pass' : 'fail'}`}>
                    <Icon id={c.ok ? 'i-pass' : 'i-fail'} />
                    {c.ok ? verdict.pass : verdict.fail}
                  </span>
                </div>
              ))}
            </div>
            <div className={`stamp ${kase.verdict.ok ? 'ok' : 'no'}${done ? '' : ' wait'}`}>
              <strong>{kase.verdict.ok ? verdict.pass : verdict.fail}</strong>
              <span>{kase.verdict.note}</span>
            </div>
            <button type="button" className={`runbtn${shown >= 0 ? ' gone' : ''}`} tabIndex={shown >= 0 ? -1 : 0} onClick={() => run()}>
              {d.run}
            </button>
          </div>
        </div>
        <p className="sample">{d.sample}</p>
      </div>
    </section>
  );
}

const RECORDS = 'PPFPPPFPPFPPPFPPPPFP';
const MISMATCH = [
  [2, 7, 9, 14, 18],
  [14],
];

export function Calibration({ k }: { k: SiteContent['calibration'] }) {
  const [after, setAfter] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  // Scrolling drives the comparison: once the grid's middle passes the middle of the screen it shows "after".
  useEffect(() => {
    let queued = false;
    const paint = () => {
      queued = false;
      const r = grid.current!.getBoundingClientRect();
      setAfter(r.top + r.height / 2 < innerHeight * 0.5 ? 1 : 0);
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(paint);
      }
    };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    paint();
    return () => {
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);
  const bad = MISMATCH[after];
  const cell = (i: number) => ({ '--k': i }) as CSSProperties;
  return (
    <section className="calib" data-reveal>
      <div className="col">
        <h2 className="display h2s">{k.title}</h2>
        <p className="lead2 rv" style={{ '--d': 3 } as CSSProperties}>
          {k.lead}
        </p>
        <div ref={grid} className="calg rv" style={{ '--d': 4 } as CSSProperties}>
          <span>{k.engineer}</span>
          <div className="cells" aria-hidden="true">
            {[...RECORDS].map((r, i) => (
              <i key={i} style={cell(i)} className={r === 'P' ? 'p' : ''} />
            ))}
          </div>
          <div className="res" aria-live="polite">
            <b>{bad.length}</b>
            <span>{after ? k.disagreementsAfter : k.disagreementsBefore}</span>
          </div>
          <span />
          <div className="cells mid" aria-hidden="true">
            {[...RECORDS].map((_, i) => (
              <i key={i} style={cell(i)} className={bad.includes(i) ? 'x' : ''} />
            ))}
          </div>
          <span>{k.judge}</span>
          <div className="cells" aria-hidden="true">
            {[...RECORDS].map((r, i) => {
              const judged = bad.includes(i) ? (r === 'P' ? 'F' : 'P') : r;
              return <i key={i} style={cell(i)} className={judged === 'P' ? 'p' : ''} />;
            })}
          </div>
        </div>
        <div className="calbar rv" style={{ '--d': 5 } as CSSProperties}>
          <div className={after ? 'calsteps done' : 'calsteps'} aria-hidden="true">
            <span className={after ? '' : 'on'}>{k.before}</span>
            <i />
            <span className={after ? 'on' : ''}>{k.after}</span>
          </div>
          <span className="sample">{k.legend}</span>
        </div>
        <ul className="cols3">
          {k.items.map((it, i) => (
            <li key={it.title} className="rv" style={{ '--d': 6 + i } as CSSProperties}>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The deck's gate: conversations enter from the left, pass through the axe and leave as pass or fail. */
export function GateCanvas({ label, pass, fail }: { label: string; pass: string; fail: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const cx = cv.getContext('2d')!;
    const SEQ = 'PPFPPFPPPFPPFPPF';
    const LANE = { P: 0.2, F: 0.8 } as const;
    const blades = ['M7-25 44-30Q50 0 44 30L7 25Z', 'M48-30.5 57-32Q64 0 57 32L48 30.5Q54 0 48-30.5Z'].map((d) => new Path2D(d));
    const ez = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
    let raf = 0;
    const t0 = performance.now() - 5200;
    const bubble = (x: number, y: number, s: number, fill: string | null, stroke: string) => {
      const r = s * 0.45;
      cx.beginPath();
      cx.roundRect(x - s * 0.8, y - s * 0.55, s * 1.6, s * 1.1, [r, r, r, s * 0.08]);
      if (fill) {
        cx.fillStyle = fill;
        cx.fill();
      } else {
        cx.lineWidth = s * 0.1;
        cx.strokeStyle = stroke;
        cx.stroke();
      }
    };
    const draw = (now: number) => {
      const st = getComputedStyle(document.documentElement);
      const L = st.getPropertyValue('--label').trim();
      const R = st.getPropertyValue('--red').trim();
      const D = st.getPropertyValue('--label-2').trim();
      const BG = st.getPropertyValue('--bg').trim();
      const dpr = devicePixelRatio || 1;
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (!w) return;
      if (cv.width !== Math.round(w * dpr)) {
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
      }
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, w, h);
      const g = w * 0.5;
      const s = Math.min(h * 0.1, 24, w * 0.04);
      const n = 16;
      const T = (now - t0) / 10000;
      const end = w - 5.5 * 16;
      let hit = 0;
      for (let i = 0; i < n; i++) {
        const p = (((T + i / n) % 1) + 1) % 1;
        const k = SEQ[i] as 'P' | 'F';
        const y0 = h * (0.14 + 0.72 * (((i * 5) % n) / n));
        const half = (g + s) / (end + s);
        if (p < half) {
          const q = p / half;
          bubble(-s + (g + s) * q, y0 + (h * 0.5 - y0) * ez((q - 0.45) / 0.55), s, null, D);
        } else {
          const q = (p - half) / (1 - half);
          if (q < 0.09) hit = Math.max(hit, 1 - q / 0.09);
          cx.globalAlpha = q > 0.86 ? (1 - q) / 0.14 : 1;
          bubble(g + (end - g) * q, h * 0.5 + (h * LANE[k] - h * 0.5) * ez(q / 0.55), s, k === 'P' ? L : R, L);
          cx.globalAlpha = 1;
        }
      }
      cx.fillStyle = L;
      cx.fillRect(g - h * 0.017, 0, h * 0.034, h);
      const z = Math.min(h / 135, w / 440) * (1 + hit * 0.05);
      for (const dir of [-1, 1]) {
        cx.save();
        cx.translate(g, h * 0.5);
        cx.scale(z * dir, z);
        cx.fillStyle = dir < 0 ? L : R;
        cx.strokeStyle = BG;
        cx.lineWidth = 3;
        for (const b of blades) {
          cx.stroke(b);
          cx.fill(b);
        }
        cx.restore();
      }
    };
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) reduced() ? draw(t0 + 5200) : (raf = requestAnimationFrame(loop));
    });
    io.observe(cv);
    const still = () => reduced() && draw(t0 + 5200);
    addEventListener('resize', still);
    const themeWatch = new MutationObserver(still);
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      themeWatch.disconnect();
      removeEventListener('resize', still);
    };
  }, []);
  return (
    <div className="gatestage rv" style={{ '--d': 3 } as CSSProperties}>
      <canvas ref={ref} role="img" aria-label={label} />
      <div className="out" aria-hidden="true">
        <b style={{ top: '20%' }}>{pass}</b>
        <b className="f" style={{ top: '80%' }}>{fail}</b>
      </div>
    </div>
  );
}
