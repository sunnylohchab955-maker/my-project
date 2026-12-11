"use client";

import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import styles from "./VStory.module.css";
import { ShopifyPreview, WordpressPreview, CodePreview } from "./ServicePreviews";

/* ---------- the 6 tiles of the Levicon V (traced from your logo) ---------- */

type TileDef = {
  d: string;
  color: string;
  group: 0 | 1 | 2; // 0 = Shopify, 1 = WordPress, 2 = Code
  from: { x: number; y: number; r: number };
};

const TILES: TileDef[] = [
  {
    // top right, yellow  -> Code
    d: "M305 93 L316 101 L422 99 L463 37 L465 22 L453 14 L349 16 L315 64 Z",
    color: "#F99D00",
    group: 2,
    from: { x: 520, y: -380, r: 40 },
  },
  {
    // top left, orange -> Code
    d: "M15 124 L18 141 L54 195 L154 196 L163 188 L134 129 L120 118 L24 117 Z",
    color: "#FC7800",
    group: 2,
    from: { x: -560, y: -200, r: -50 },
  },
  {
    // right, second -> WordPress
    d: "M411 121 L400 113 L297 115 L264 161 L255 188 L264 195 L368 194 L410 134 Z",
    color: "#FB8400",
    group: 1,
    from: { x: 600, y: 120, r: 35 },
  },
  {
    // left, second -> WordPress
    d: "M63 216 L92 276 L104 287 L182 287 L202 259 L188 226 L172 208 L73 207 Z",
    color: "#FC6500",
    group: 1,
    from: { x: -480, y: 230, r: 60 },
  },
  {
    // right, third -> Shopify
    d: "M203 281 L214 288 L313 286 L357 215 L348 207 L244 209 L203 270 Z",
    color: "#FC6900",
    group: 0,
    from: { x: 420, y: 300, r: -45 },
  },
  {
    // bottom, red -> Shopify
    d: "M111 307 L147 383 L172 396 L253 391 L302 315 L290 298 L127 298 Z",
    color: "#FC4200",
    group: 0,
    from: { x: -140, y: 330, r: 25 },
  },
];

/* how bright each group of tiles is across the scroll (0 to 1) */
const TILE_OPACITY: Record<number, { inp: number[]; out: number[] }> = {
  0: { inp: [0, 0.34, 0.65, 0.69, 1], out: [0.55, 1, 1, 0.28, 0.28] },
  1: {
    inp: [0, 0.34, 0.46, 0.52, 0.65, 0.69, 0.82, 0.86, 1],
    out: [0.55, 1, 1, 0.28, 0.28, 1, 1, 0.28, 0.28],
  },
  2: {
    inp: [0, 0.34, 0.46, 0.52, 0.82, 0.86, 1],
    out: [0.55, 1, 1, 0.28, 0.28, 1, 1],
  },
};

function Tile({ t, p }: { t: TileDef; p: MotionValue<number> }) {
  const x = useTransform(p, [0.04, 0.34], [t.from.x, 0]);
  const y = useTransform(p, [0.04, 0.34], [t.from.y, 0]);
  const rotate = useTransform(p, [0.04, 0.34], [t.from.r, 0]);
  const cfg = TILE_OPACITY[t.group];
  const opacity = useTransform(p, cfg.inp, cfg.out);

  return (
    <motion.path
      d={t.d}
      fill={t.color}
      stroke={t.color}
      strokeWidth={12}
      strokeLinejoin="round"
      style={{
        x,
        y,
        rotate,
        opacity,
        transformBox: "fill-box",
        transformOrigin: "center",
      }}
    />
  );
}

/* ---------- the 3 services ---------- */

const SERVICES = [
  {
    no: "01",
    title: "Shopify Websites",
    line: "Online stores built to convert.",
    text: "Custom Shopify themes and store builds, from product pages to checkout, designed to turn visitors into customers.",
    tags: ["Custom themes", "Figma to Shopify", "Checkout", "Speed"],
       href: "/shopify-websites",
    kind: "shopify",
    inp: [0.44, 0.5, 0.65, 0.69],
    alpha: [0, 1, 1, 0],
    shift: [40, 0, 0, -40],
  },
  {
    no: "02",
    title: "WordPress Websites",
    line: "Websites you fully control.",
    text: "Fast WordPress sites with a clean editor, so your team can update anything without calling a developer.",
    tags: ["Custom themes", "Easy editing", "Speed", "SEO ready"],
        href: "/wordpress",
    kind: "wordpress",
    inp: [0.65, 0.69, 0.82, 0.86],
    alpha: [0, 1, 1, 0],
    shift: [40, 0, 0, -40],
  },
  {
    no: "03",
    title: "Code Websites",
    line: "Hand-coded for speed and scale.",
    text: "Custom Next.js and React websites and web apps with clean code and no template limits.",
    tags: ["Next.js", "React", "Web apps", "APIs"],
        href: "/code-websites",
    kind: "code",
    inp: [0.82, 0.86, 0.98, 1],
    alpha: [0, 1, 1, 1],
    shift: [40, 0, 0, 0],
  },
];

function Service({ s, p }: { s: (typeof SERVICES)[number]; p: MotionValue<number> }) {
  const opacity = useTransform(p, s.inp, s.alpha);
  const y = useTransform(p, s.inp, s.shift);
  const pointerEvents = useTransform(opacity, (v) => (v > 0.5 ? "auto" : "none"));

  return (
    <motion.div className={styles.service} style={{ opacity, y, pointerEvents }}>
      <span className={styles.serviceNo}>
        {s.no} <i /> 03
      </span>
      <h2 className={styles.serviceTitle}>{s.title}</h2>
      <p className={styles.serviceLine}>{s.line}</p>
      <p className={styles.serviceText}>{s.text}</p>
            <div className={styles.previewWrap}>
        {s.kind === "shopify" && <ShopifyPreview />}
        {s.kind === "wordpress" && <WordpressPreview />}
        {s.kind === "code" && <CodePreview />}
      </div>
      <a href={s.href} className={styles.serviceLink}>
        Explore {s.title.split(" ")[0]} <span>→</span>
      </a>
    </motion.div>
  );
}

/* ---------- intro animation on page load ---------- */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HEADLINE = [
  [{ w: "Websites" }, { w: "That" }, { w: "Elevate", a: true }, { w: "Brands.", a: true }],
  [{ w: "Drive" }, { w: "Real" }, { w: "Growth." }],
];

function Headline({ delay = 0.25 }: { delay?: number }) {
  let n = 0;
  return (
    <>
      {HEADLINE.map((line, li) => (
        <span className={styles.line} key={li}>
          {line.map((x) => {
            const d = delay + n++ * 0.09;
            return (
              <Fragment key={x.w}>
                <span className={styles.mask}>
                  <motion.span
                    className={`${styles.word} ${x.a ? styles.accentWord : ""}`}
                    initial={{ y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, ease: EASE, delay: d }}
                  >
                    {x.w}
                  </motion.span>
                </span>{" "}
              </Fragment>
            );
          })}
        </span>
      ))}
    </>
  );
}

const CHIPS = ["Shopify Websites", "WordPress Websites", "Code Websites"];


/* ---------- main component ---------- */

export default function VStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const introOpacity = useTransform(p, [0.06, 0.26], [1, 0]);
  const introY = useTransform(p, [0.06, 0.26], [0, -70]);
  const introEvents = useTransform(p, [0.14, 0.15], ["auto", "none"]);
  const cueOpacity = useTransform(p, [0, 0.06], [1, 0]);

  const glowOpacity = useTransform(p, [0.1, 0.34], [0, 1]);
  const glowScale = useTransform(p, [0.1, 0.34], [0.6, 1]);

  const vX = useTransform(p, [0.38, 0.5], ["0vw", "-24vw"]);
  const vScale = useTransform(p, [0.38, 0.5], [1, 0.82]);

  return (
    <section className={styles.story} ref={ref}>
      <div className={styles.stage}>
        <div className={styles.grid} />

        {/* glow behind the V */}
        <motion.div
          className={styles.glow}
          style={{ opacity: glowOpacity, scale: glowScale, x: vX }}
        />

       
                {/* THE V */}
        <motion.div className={styles.vWrap} style={{ x: vX, scale: vScale }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
          >
            <svg viewBox="0 0 480 411" className={styles.vSvg} aria-label="Levicon V mark">
              {TILES.map((t, i) => (
                <Tile key={i} t={t} p={p} />
              ))}
            </svg>
          </motion.div>
        </motion.div>

                {/* INTRO TEXT */}
        <motion.div
          className={styles.intro}
          style={{ opacity: introOpacity, y: introY, pointerEvents: introEvents }}
        >
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            <span className={styles.badgeDot} />
            Website Design Studio • Since 2026
          </motion.div>

          <h1 className={styles.title}>
            <Headline />
          </h1>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.0 }}
          >
            Levicon designs and builds premium Shopify, WordPress and custom-coded
            websites that help ambitious brands stand out and sell more.
          </motion.p>

          <motion.div
            className={styles.buttons}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.15 }}
          >
            <a href="/contact" className={styles.btnPrimary}>
              Start Your Project
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7M17 7H9M17 7V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="/portfolio" className={styles.btnSecondary}>
              View Portfolio
            </a>
          </motion.div>

          <motion.div
            className={styles.chips}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.35 }}
          >
            {CHIPS.map((c) => (
              <span className={styles.chip} key={c}>
                <i /> {c}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* SERVICES PANEL */}
        <div className={styles.panel}>
          {SERVICES.map((s) => (
            <Service key={s.no} s={s} p={p} />
          ))}
        </div>

        <motion.div className={styles.cue} style={{ opacity: cueOpacity }}>
          Scroll
          <span />
        </motion.div>
      </div>
    </section>
  );
}