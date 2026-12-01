"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND, HANG, HONEYS, NAV, SIZES } from "../../config";
import { withBasePath } from "../../data/homepage";
import { addToBasket, useBasket } from "../../lib/basket";
import { startPollen, type PollenState } from "./pollen";

/**
 * Honey on balloons.
 *
 * One jar hangs under a bunch of balloons in the middle of the screen,
 * over the valley its flowers grow in. Change honey and the jar is
 * carried up and away while the next one rises from below, the valley
 * cross-fades to a new one, and the pollen in the air streams upward.
 * Click the jar and it moves aside for its tasting notes.
 *
 * How it moves
 *   Every honey has its own "rig": a point (where the strings are tied)
 *   with the balloons above it and the jar below. Only the current rig
 *   is on screen; the others wait above or below it. Each rig's height
 *   is a spring, so it overshoots a little and settles, and the jar
 *   swings from the knot like a pendulum — with the pointer, when it is
 *   poked, and whenever the rig is moving.
 *
 * The frame loop writes transforms directly; React re-renders only when
 * the honey changes or a panel opens.
 */

const BASE = "https://smartduke.studio/demo/necta";
const N = HONEYS.length;
const AUTOPLAY_MS = 6500;
const IDLE_BEFORE_AUTOPLAY_MS = 9000;

const mod = (a: number, n: number) => ((a % n) + n) % n;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const money = (n: number) => `${BRAND.currency}${n}`;
const two = (n: number) => String(n).padStart(2, "0");
const img = (f: string) => `${BASE}/img/${f}`;

export function Necta() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const rigs = useRef<(HTMLDivElement | null)[]>([]);
  const bees = useRef<(HTMLImageElement | null)[]>([]);
  const butterfly = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // the simulation. y / vy: each rig's height off its resting place, in screen-heights. theta: the jar's swing, in degrees.
  const sim = useRef({
    y: HONEYS.map((_, i): number => (i === 0 ? 1.4 : 9)), vy: HONEYS.map((): number => 0), goal: HONEYS.map((_, i): number => (i === 0 ? 0 : 9)),
    theta: 0, vtheta: 0, scatter: 0, px: 0, py: 0, tx: 0, ty: 0, detail: 0, open: false, active: 0, lastTouch: 0,
  });
  const pollen = useRef<PollenState>({ gust: 0.6, color: HONEYS[0].spark, px: 0, py: 0 });

  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(-1);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);
  const basket = useBasket();
  const [added, setAdded] = useState(false);

  /** Bring honey `i` in. `dir` 1: the old jar leaves upward and the new one rises from below; -1 the other way. */
  const show = useCallback((i: number, dir: 1 | -1, fromUser = true) => {
    const s = sim.current;
    const next = mod(i, N);
    if (next === s.active) return;
    const old = s.active;
    s.goal[old] = -dir * 1.5;          // off the top (or bottom)
    s.y[next] = dir * 1.5;             // start off the other side
    s.vy[next] = 0;
    s.goal[next] = 0;
    s.vtheta += dir * 2.2;             // the change of direction sets the jar swinging
    s.scatter = 1;
    s.active = next;
    if (fromUser) s.lastTouch = performance.now();
    pollen.current.gust = 1;
    pollen.current.color = HONEYS[next].spark;
    setPrevious(old);
    setActive(next);
    setSize(0);
    setQty(1);
  }, []);
  const step = useCallback((by: 1 | -1, fromUser = true) => show(sim.current.active + by, by, fromUser), [show]);
  const goTo = useCallback((i: number) => { const d = mod(i - sim.current.active, N); if (d) show(i, d <= N / 2 ? 1 : -1); }, [show]);

  /* ── the frame loop ─────────────────────────────────────────────── */
  useEffect(() => {
    const el = stage.current, host = root.current;
    if (!el || !host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = sim.current;
    s.lastTouch = performance.now();
    let raf = 0, last = performance.now(), lastAuto = last, seen = true;
    let W = el.clientWidth, H = el.clientHeight, phone = W < 760;
    const measure = () => { W = el.clientWidth; H = el.clientHeight; phone = W < 760; };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);
    if (reduce) { s.y[0] = 0; }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!seen || !W) return;
      const t = now / 1000;
      const f = dt * 60; // how many 60 fps frames this one is worth

      if (!reduce && !s.open && !document.hidden && now - s.lastTouch > IDLE_BEFORE_AUTOPLAY_MS && now - lastAuto > AUTOPLAY_MS) {
        step(1, false);
        lastAuto = now;
      }

      // the pointer, eased
      s.px += (s.tx - s.px) * Math.min(1, 0.06 * f);
      s.py += (s.ty - s.py) * Math.min(1, 0.06 * f);
      host.style.setProperty("--px", s.px.toFixed(4));
      host.style.setProperty("--py", s.py.toFixed(4));
      pollen.current.px = s.px;
      pollen.current.py = s.py;

      // the detail view: the rig moves aside (desktop) or up and smaller (phone)
      const want = s.open ? 1 : 0;
      s.detail = reduce ? want : s.detail + (want - s.detail) * Math.min(1, 0.08 * f);
      const k = s.detail;

      // where the strings are tied, when at rest
      const knotX = W * 0.5 + (phone ? 0 : -W * 0.2 * k);
      const knotY = phone ? H * (0.31 - 0.1 * k) : H * 0.44;
      const scale = phone ? 1 - 0.36 * k : 1 + 0.05 * k;
      const jh = (phone ? 0.27 : 0.34) * H;

      // the jar swings from the knot: a damped pendulum, nudged by the pointer and by the rig's own movement
      const rest = reduce ? 0 : s.px * 3.2 + Math.sin(t * 0.7) * 1.1;
      s.vtheta += (rest - s.theta) * 0.02 * f - s.vy[s.active] * 14 * f;
      s.vtheta *= Math.pow(0.94, f);
      s.theta = reduce ? 0 : clamp(s.theta + s.vtheta * f, -24, 24);
      s.scatter *= Math.pow(0.965, f);

      for (let i = 0; i < N; i++) {
        const node = rigs.current[i];
        if (!node) continue;
        // a spring on the rig's height: it rises past its mark and settles back
        if (reduce) { s.y[i] = s.goal[i]; s.vy[i] = 0; }
        else {
          s.vy[i] += (s.goal[i] - s.y[i]) * 0.012 * f;
          s.vy[i] *= Math.pow(0.86, f);
          s.y[i] += s.vy[i] * f;
        }
        const gone = Math.abs(s.y[i]) > 1.35;
        node.style.visibility = gone ? "hidden" : "visible";
        if (gone) continue;
        const mine = i === s.active;
        const bob = reduce ? 0 : Math.sin(t * 1.05 + i) * H * 0.008;
        node.style.transform = `translate3d(${knotX.toFixed(1)}px, ${(knotY + s.y[i] * H + bob).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        node.style.setProperty("--th", `${(mine ? s.theta : s.theta * 0.5).toFixed(2)}deg`);
      }

      // two bees circle the jar; they dart outward when the honey changes or the jar is poked
      const cx = knotX, cy = knotY + s.y[s.active] * H + jh * 0.55 * scale;
      for (let b = 0; b < 2; b++) {
        const node = bees.current[b];
        if (!node) continue;
        const dir = b ? -1 : 1;
        const a = t * (0.75 + b * 0.22) * dir + b * 2.4;
        const spread = 1 + s.scatter * 1.3;
        // a tilted circle round the jar: the near half passes low and in front, the far half high and behind
        const front = Math.sin(a) > 0;
        const x = cx + Math.cos(a) * jh * (0.78 + b * 0.22) * spread * scale;
        const y = cy - b * jh * 0.72 * scale + jh * 0.05 + Math.sin(a) * jh * 0.3 * spread * scale + Math.sin(t * 5 + b) * 4;
        const heading = -Math.sin(a) * dir; // which way it is travelling; the image faces right
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${front ? 1 : 0.82}) scaleX(${heading >= 0 ? 1 : -1}) rotate(${(Math.sin(t * 3 + b) * 6).toFixed(1)}deg)`;
        node.style.zIndex = front ? "3" : "1";
        node.style.opacity = Math.abs(s.y[s.active]) > 0.6 ? "0" : "1";
      }
      const fly = butterfly.current;
      if (fly) {
        const x = W * (0.5 + 0.4 * Math.sin(t * 0.11 + 1));
        const y = H * (0.2 + 0.09 * Math.sin(t * 0.29));
        fly.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(Math.cos(t * 0.11 + 1) * 18).toFixed(1)}deg)`;
      }
    };
    raf = requestAnimationFrame(frame);

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      s.tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      s.ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    };
    window.addEventListener("pointermove", move, { passive: true });

    const stopPollen = canvas.current && !reduce ? startPollen(canvas.current, pollen.current, phone ? 260 : 520) : () => {};
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", move); stopPollen(); };
  }, [step]);

  /* ── swipe, wheel and keys ──────────────────────────────────────── */
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const s = sim.current;
    let x0 = 0, y0 = 0, id = -1, done = false;
    const down = (e: PointerEvent) => { if (s.open) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; done = false; };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id || done) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      // a sideways swipe changes the honey; a vertical one is the page scrolling
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        done = true;
        el.dataset.swiped = "1";
        step(dx < 0 ? 1 : -1);
        setTimeout(() => { delete el.dataset.swiped; }, 350);
      }
    };
    const up = (e: PointerEvent) => { if (e.pointerId === id) id = -1; };
    let acc = 0, timer = 0, locked = 0;
    const wheel = (e: WheelEvent) => {
      if (s.open || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      acc += e.deltaX;
      const now = performance.now();
      if (Math.abs(acc) > 70 && now - locked > 700) { step(acc > 0 ? 1 : -1); acc = 0; locked = now; }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { acc = 0; }, 200);
    };
    const key = (e: KeyboardEvent) => {
      if (s.open) return;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") { step(1); e.preventDefault(); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { step(-1); e.preventDefault(); }
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("keydown", key);
      window.clearTimeout(timer);
    };
  }, [step]);

  /* ── the tasting notes ──────────────────────────────────────────── */
  const hadFocus = useRef(false);
  useEffect(() => {
    sim.current.open = open;
    sim.current.lastTouch = performance.now();
    if (!open) { if (hadFocus.current) stage.current?.focus({ preventScroll: true }); return; }
    hadFocus.current = true;
    const t = window.setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 400);
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", esc);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", esc); };
  }, [open]);

  useEffect(() => {
    if (!menuOpen) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menuOpen]);

  /** Clicking the jar gives it a push and startles the bees, then opens (or closes) its notes. */
  const poke = () => {
    if (stage.current?.dataset.swiped) return;
    const s = sim.current;
    s.vtheta += (s.px >= 0 ? -1 : 1) * 3.4;
    s.scatter = 1;
    pollen.current.gust = Math.max(pollen.current.gust, 0.5);
    setOpen((o) => !o);
  };

  const honey = HONEYS[active];
  const price = honey.prices[size];
  const add = () => {
    addToBasket(qty);
    setAdded(true);
    sim.current.scatter = 1;
    pollen.current.gust = 0.8;
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section
      ref={root}
      className={`necta${open ? " is-open" : ""}`}
      style={{ ["--accent" as string]: honey.accent, ["--ink" as string]: honey.ink }}
      aria-roledescription="carousel"
      aria-label={`${BRAND.name} honeys`}
    >
      {/* the valleys: all five are stacked and cross-fade */}
      <div className="nc-worlds" aria-hidden>
        {HONEYS.map((h, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={h.world} src={h.world.startsWith("/") ? withBasePath(h.world) : img(h.world)} alt="" className={i === active ? "is-on" : ""} draggable={false} decoding="async" />
        ))}
      </div>

      <div className="nc-clouds" aria-hidden>
        {/* eslint-disable @next/next/no-img-element */}
        <img src={img("bit-05.webp")} alt="" className="c1" draggable={false} />
        <img src={img("bit-06.webp")} alt="" className="c2" draggable={false} />
        <img src={img("bit-05.webp")} alt="" className="c3" draggable={false} />
        {/* eslint-enable @next/next/no-img-element */}
      </div>

      {/* the huge word in the sky */}
      <div className="nc-word" aria-hidden>
        {HONEYS.map((h, i) => (
          <span key={h.word} className={i === active ? "is-on" : i === previous ? "is-off" : ""} style={{ ["--len" as string]: h.word.length }}>
            {h.word.split("").map((c, k) => <i key={k} style={{ ["--k" as string]: k }}>{c}</i>)}
          </span>
        ))}
      </div>

      {/* the jars on their balloons */}
      <div className="nc-stage" ref={stage} tabIndex={0} aria-label="Honeys — swipe or use the arrow keys" onClick={(e) => { if (open && e.target === e.currentTarget) setOpen(false); }}>
        {/* petals drift across behind the jar */}
        {/* eslint-disable @next/next/no-img-element */}
        <img className="nc-petals p1" src={img("bit-04.webp")} alt="" draggable={false} aria-hidden />
        <img className="nc-petals p2" src={img("bit-04.webp")} alt="" draggable={false} aria-hidden />
        {/* eslint-enable @next/next/no-img-element */}
        {HONEYS.map((h, i) => (
          <div key={h.jar} className="nc-rig" ref={(n) => { rigs.current[i] = n; }} style={{ ["--hang" as string]: `${HANG * 100}%` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="nc-balloons" src={img(h.balloons)} alt="" draggable={false} decoding="async" />
            <button
              type="button" className="nc-jar" onClick={poke} tabIndex={i === active ? 0 : -1}
              aria-label={`${h.name} — ${open ? "close" : "view"} the tasting notes`} aria-expanded={i === active ? open : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(h.jar)} alt="" draggable={false} decoding="async" />
            </button>
          </div>
        ))}
        {/* eslint-disable @next/next/no-img-element */}
        <img className="nc-bee" ref={(n) => { bees.current[0] = n; }} src={img("bit-01.webp")} alt="" draggable={false} aria-hidden />
        <img className="nc-bee nc-bee--small" ref={(n) => { bees.current[1] = n; }} src={img("bit-02.webp")} alt="" draggable={false} aria-hidden />
        <div className="nc-butterfly" ref={butterfly} aria-hidden><img src={img("bit-03.webp")} alt="" draggable={false} /></div>
        {/* eslint-enable @next/next/no-img-element */}
      </div>

      <canvas className="nc-pollen" ref={canvas} aria-hidden />

      <header className="nc-nav">
        <a href="#" className="nc-brand" aria-label={`${BRAND.name} home`}>{BRAND.name}</a>
        <nav aria-label="Main">{NAV.map((n) => <a key={n.label} href={n.href}>{n.label}</a>)}</nav>
        <div className="nc-nav-actions">
          <a href="#" className="nc-basket" aria-label={`Basket, ${basket} items`}>Basket <span key={basket}>{basket}</span></a>
          <button
            type="button"
            className="nc-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nc-mobile-menu"
            onClick={() => setMenuOpen((m) => !m)}
          >
            {menuOpen ? (
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                <path d="M5 5 L15 15 M15 5 L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                <path d="M3.5 5.5 H16.5 M3.5 10 H16.5 M3.5 14.5 H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav id="nc-mobile-menu" className="nc-mobile-menu" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
      )}

      {/* the honey in the middle */}
      <div className="nc-card" inert={open}>
        {/* the price, on a honeycomb sticker stuck to the corner */}
        <b className="nc-sticker" key={`p${active}`} aria-label={`From ${money(honey.prices[0])} for ${SIZES[0]}`}>
          <small>from</small>{money(honey.prices[0])}<small>{SIZES[0]}</small>
        </b>
        <div key={honey.jar} className="nc-card-in">
          <p className="nc-count"><b>{two(active + 1)}</b> / {two(N)} · {honey.origin}</p>
          <h1>{honey.name}</h1>
          <p className="nc-line">{honey.line}</p>
          <ul className="nc-tags">{honey.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <button type="button" className="nc-cta nc-cta--full" onClick={() => setOpen(true)}>Tasting notes <i aria-hidden>→</i></button>
        </div>
      </div>

      {/* the comb: one honeycomb cell per honey, each holding its little jar */}
      <div className="nc-comb" inert={open}>
        <ol>
          {HONEYS.map((h, i) => (
            <li key={h.jar} style={{ ["--x" as string]: i * 37, ["--y" as string]: (i % 2) * 58 }}>
              <button type="button" onClick={() => goTo(i)} aria-label={`Go to ${h.name}`} aria-current={i === active} style={{ ["--dot" as string]: h.accent }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(h.jar)} alt="" draggable={false} decoding="async" />
              </button>
            </li>
          ))}
        </ol>
        <p key={`n${active}`}><b>{two(active + 1)}</b>{honey.word}</p>
      </div>

      {/* tasting notes */}
      <aside className="nc-detail" aria-label={`${honey.name} — tasting notes`} aria-hidden={!open} inert={!open}>
        <button type="button" ref={closeBtn} className="nc-close" onClick={() => setOpen(false)} aria-label="Close tasting notes"><span aria-hidden>×</span></button>
        <div key={honey.jar} className="nc-detail-in">
          <p className="nc-count"><b>{two(active + 1)}</b> / {two(N)} · {honey.origin}</p>
          <h2>{honey.name}</h2>
          <p className="nc-story">{honey.story}</p>

          <ul className="nc-taste">
            {([["Sweetness", honey.taste.sweet], ["Floral", honey.taste.floral], ["Body", honey.taste.body]] as const).map(([label, v], i) => (
              <li key={label} style={{ ["--i" as string]: i }}>
                <span>{label}</span>
                <span className="nc-cells" role="img" aria-label={`${v} out of 5`}>
                  {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= v ? "is-full" : ""} style={{ ["--n" as string]: n }} />)}
                </span>
              </li>
            ))}
          </ul>

          <dl>
            <div><dt>Harvest</dt><dd>{honey.harvest}</dd></div>
            <div><dt>Lovely with</dt><dd>{honey.pairs}</dd></div>
          </dl>

          <div className="nc-sizes" role="radiogroup" aria-label="Jar size">
            {SIZES.map((s, i) => (
              <button key={s} type="button" role="radio" aria-checked={size === i} onClick={() => setSize(i)}>{s} · {money(honey.prices[i])}</button>
            ))}
          </div>

          <div className="nc-buy">
            <div className="nc-qty" role="group" aria-label="Jars">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="One fewer" disabled={qty <= 1}>−</button>
              <span aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="One more" disabled={qty >= 9}>+</button>
            </div>
            <button type="button" className="nc-cta nc-cta--full" onClick={add} aria-live="polite">
              {added ? "In your basket ✓" : <>Add to basket · {money(price * qty)}</>}
            </button>
          </div>
        </div>
      </aside>
    </section>
  );
}
