"use client";

import { Fragment, type ReactNode } from "react";
import { motion } from "framer-motion";
import styles from "./PlatformCards.module.css";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------
   WORD-BY-WORD REVEAL
   Each word sits inside a mask and slides up into view.
   stagger = gap between words (smaller = faster)
   delay   = wait before the first word
------------------------------------------------------------------- */
function RevealText({
  text,
  delay = 0,
  stagger = 0.06,
  accent = [],
}: {
  text: string;
  delay?: number;
  stagger?: number;
  accent?: string[];
}) {
  const words = text.split(" ");

  return (
    <motion.span
      className={styles.reveal}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className={styles.mask} aria-hidden="true">
            <motion.span
              className={`${styles.word} ${accent.includes(w) ? styles.accent : ""}`}
              variants={{
                hidden: { y: "118%" },
                show: { y: "0%", transition: { duration: 0.8, ease: EASE } },
              }}
            >
              {w}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </motion.span>
  );
}

/* ---------------- floating icon box used in the illustrations ---------------- */

function Sat({
  x,
  y,
  delay,
  children,
}: {
  x: number;
  y: number;
  delay: string;
  children: ReactNode;
}) {
  return (
    <g className={styles.sat} style={{ animationDelay: delay }}>
      <rect x={x} y={y} width="36" height="36" rx="10" fill="#fff" stroke="#0b0b0c" strokeWidth="2.2" />
      {children}
    </g>
  );
}

const svgProps = {
  viewBox: "0 0 320 240",
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ---------------- ILLUSTRATION 1: SHOPIFY ---------------- */

function ShopifyArt() {
  return (
    <svg {...svgProps} className={styles.svg}>
      <circle className={styles.orbit} cx="160" cy="120" r="98" stroke="#ff5a1f" strokeOpacity=".5" strokeWidth="1.6" strokeDasharray="4 7" />
      <ellipse cx="160" cy="182" rx="62" ry="7" fill="#ffd9c2" />

      <rect x="96" y="72" width="128" height="104" rx="6" fill="#fff" stroke="#0b0b0c" strokeWidth="2.5" />
      <path
        d="M96 72 H224 V94 a12.8 12.8 0 0 1 -25.6 0 a12.8 12.8 0 0 1 -25.6 0 a12.8 12.8 0 0 1 -25.6 0 a12.8 12.8 0 0 1 -25.6 0 a12.8 12.8 0 0 1 -25.6 0 Z"
        fill="#ff5a1f"
        stroke="#0b0b0c"
        strokeWidth="2.5"
      />
      <rect x="108" y="112" width="52" height="46" rx="6" fill="#ffd0b3" stroke="#0b0b0c" strokeWidth="2" />
      <circle cx="134" cy="132" r="10" fill="#fff" />
      <rect x="170" y="114" width="44" height="7" rx="3.5" fill="#0b0b0c" />
      <rect x="170" y="127" width="32" height="6" rx="3" fill="#e8e1da" />
      <rect x="170" y="141" width="44" height="16" rx="8" fill="#ff5a1f" stroke="#0b0b0c" strokeWidth="2" />

      <Sat x={142} y={4} delay="0s">
        <circle cx="160" cy="22" r="8" fill="#ff5a1f" />
        <path d="M156 22 l3 3 l6 -6" stroke="#fff" strokeWidth="2.2" />
      </Sat>
      <Sat x={44} y={102} delay="0.6s">
        <rect x="54" y="116" width="16" height="13" rx="3" fill="#ff5a1f" />
        <path d="M58 116 v-3 a4 4 0 0 1 8 0 v3" stroke="#0b0b0c" strokeWidth="2" />
      </Sat>
      <Sat x={240} y={102} delay="1.2s">
        <path d="M249 112 h4 l3.5 13 h12 l3 -9.5 h-17.5" stroke="#ff5a1f" strokeWidth="2.4" />
        <circle cx="258" cy="130" r="2" fill="#ff5a1f" />
        <circle cx="267" cy="130" r="2" fill="#ff5a1f" />
      </Sat>
      <Sat x={142} y={200} delay="1.8s">
        <ellipse cx="160" cy="224" rx="9" ry="3.5" fill="#ff5a1f" stroke="#0b0b0c" strokeWidth="1.5" />
        <ellipse cx="160" cy="218" rx="9" ry="3.5" fill="#ff5a1f" stroke="#0b0b0c" strokeWidth="1.5" />
        <ellipse cx="160" cy="212" rx="9" ry="3.5" fill="#ff5a1f" stroke="#0b0b0c" strokeWidth="1.5" />
      </Sat>
    </svg>
  );
}

/* ---------------- ILLUSTRATION 2: WORDPRESS ---------------- */

function WordpressArt() {
  return (
    <svg {...svgProps} className={styles.svg}>
      <circle className={styles.orbit} cx="160" cy="120" r="98" stroke="#ff5a1f" strokeOpacity=".5" strokeWidth="1.6" strokeDasharray="4 7" />

      <rect x="92" y="66" width="136" height="110" rx="6" fill="#fff" stroke="#0b0b0c" strokeWidth="2.5" />
      <rect x="93.5" y="67.5" width="133" height="18" fill="#fff3ea" />
      <circle cx="102" cy="76" r="2.5" fill="#0b0b0c" />
      <circle cx="110" cy="76" r="2.5" fill="#0b0b0c" />
      <circle cx="118" cy="76" r="2.5" fill="#0b0b0c" />
      <rect x="190" y="70" width="32" height="12" rx="6" fill="#ff5a1f" />
      <rect x="93.5" y="86" width="32" height="88.5" fill="#fff3ea" />
      <rect x="99" y="94" width="18" height="5" rx="2.5" fill="#ff5a1f" />
      <rect x="99" y="106" width="18" height="5" rx="2.5" fill="#e8d5c8" />
      <rect x="99" y="118" width="18" height="5" rx="2.5" fill="#e8d5c8" />
      <rect x="99" y="130" width="18" height="5" rx="2.5" fill="#e8d5c8" />

      <rect x="134" y="96" width="70" height="9" rx="4.5" fill="#0b0b0c" />
      <rect x="134" y="112" width="86" height="34" rx="6" fill="#ffb27d" stroke="#0b0b0c" strokeWidth="2" />
      <circle cx="150" cy="124" r="5" fill="#fff" />
      <path d="M134 146 l20 -14 l12 9 l10 -7 l24 12 Z" fill="#ff5a1f" stroke="none" />
      <rect x="134" y="154" width="86" height="6" rx="3" fill="#e8e1da" />
      <rect x="134" y="165" width="56" height="6" rx="3" fill="#e8e1da" />

      <path d="M200 138 v26 l7 -6 l5 11 l6 -3 l-5 -11 h9 Z" fill="#0b0b0c" stroke="#fff" strokeWidth="2" />

      <Sat x={142} y={4} delay="0s">
        <path d="M153 30 l1.6 -5.6 l11 -11 l4 4 l-11 11 Z" fill="#ff5a1f" stroke="none" />
      </Sat>
      <Sat x={44} y={102} delay="0.6s">
        <path d="M62 111 l12 6 l-12 6 l-12 -6 Z" fill="#ff5a1f" stroke="none" />
        <path d="M50 124 l12 6 l12 -6" stroke="#ff5a1f" strokeWidth="2.4" />
      </Sat>
      <Sat x={240} y={102} delay="1.2s">
        <circle cx="258" cy="120" r="8" stroke="#ff5a1f" strokeWidth="2.6" />
        <circle cx="258" cy="120" r="3" fill="#ff5a1f" stroke="none" />
        <path d="M258 108 v4 M258 128 v4 M246 120 h4 M266 120 h4" stroke="#ff5a1f" strokeWidth="2.4" />
      </Sat>
      <Sat x={142} y={200} delay="1.8s">
        <rect x="150" y="209" width="20" height="16" rx="3" stroke="#ff5a1f" strokeWidth="2.4" />
        <circle cx="156" cy="215" r="2" fill="#ff5a1f" stroke="none" />
        <path d="M150 224 l7 -6 l5 4 l4 -3 l4 5" stroke="#ff5a1f" strokeWidth="2.2" />
      </Sat>
    </svg>
  );
}

/* ---------------- ILLUSTRATION 3: CODE ---------------- */

function CodeArt() {
  return (
    <svg {...svgProps} className={styles.svg}>
      <circle className={styles.orbit} cx="160" cy="120" r="98" stroke="#ff5a1f" strokeOpacity=".5" strokeWidth="1.6" strokeDasharray="4 7" />

      <rect x="92" y="64" width="136" height="94" rx="8" fill="#0b0b0c" stroke="#0b0b0c" strokeWidth="2.5" />
      <circle cx="104" cy="76" r="2.6" fill="#ff5f57" />
      <circle cx="112" cy="76" r="2.6" fill="#febc2e" />
      <circle cx="120" cy="76" r="2.6" fill="#28c840" />
      <rect x="104" y="90" width="44" height="6" rx="3" fill="#ff5a1f" />
      <rect x="154" y="90" width="30" height="6" rx="3" fill="#ffb27d" />
      <rect x="112" y="103" width="60" height="6" rx="3" fill="#fff" opacity=".85" />
      <rect x="112" y="116" width="40" height="6" rx="3" fill="#fff" opacity=".85" />
      <rect x="104" y="129" width="34" height="6" rx="3" fill="#ff5a1f" />
      <rect x="144" y="129" width="50" height="6" rx="3" fill="#ffb27d" />
      <rect className={styles.caret} x="104" y="142" width="6" height="9" fill="#fff" stroke="none" />
      <path d="M80 162 H240 L230 174 H90 Z" fill="#fff" stroke="#0b0b0c" strokeWidth="2.5" />

      <Sat x={142} y={4} delay="0s">
        <text x="160" y="27" textAnchor="middle" fontSize="15" fontWeight="800" fontFamily="ui-monospace, Menlo, monospace" fill="#ff5a1f" stroke="none">
          {"</>"}
        </text>
      </Sat>
      <Sat x={44} y={102} delay="0.6s">
        <path d="M50 127 a12 12 0 0 1 24 0" stroke="#ff5a1f" strokeWidth="3" />
        <path d="M62 127 l6 -8" stroke="#0b0b0c" strokeWidth="2.2" />
        <circle cx="62" cy="127" r="2" fill="#0b0b0c" stroke="none" />
      </Sat>
      <Sat x={240} y={102} delay="1.2s">
        <circle cx="258" cy="120" r="9" stroke="#ff5a1f" strokeWidth="2.6" />
        <path d="M253 120 l4 4 l7 -8" stroke="#ff5a1f" strokeWidth="2.6" />
      </Sat>
      <Sat x={142} y={200} delay="1.8s">
        <text x="160" y="224" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="ui-monospace, Menlo, monospace" fill="#ff5a1f" stroke="none">
          {"{ }"}
        </text>
      </Sat>
    </svg>
  );
}

/* ------------------------------------------------------------------
   CARD CONTENT. Edit the words here.
------------------------------------------------------------------- */
const CARDS = [
  {
    Art: ShopifyArt,
    label: "Shopify Websites",
    title: "Stores built to sell.",
    text: "Custom Shopify themes, product pages and checkout flows designed around your brand, so more visitors become customers.",
    tags: ["Custom themes", "Figma to Shopify", "Product pages", "Speed"],
  },
  {
    Art: WordpressArt,
    label: "WordPress Websites",
    title: "Sites you control.",
    text: "Fast, clean WordPress websites with an easy editor, so your team can update pages without waiting on a developer.",
    tags: ["Custom themes", "Easy editing", "Speed", "SEO ready"],
  },
  {
    Art: CodeArt,
    label: "Code Websites",
    title: "Built from scratch.",
    text: "Custom Next.js and React websites and web apps with clean code, no template limits and top speed.",
    tags: ["Next.js", "React", "Web apps", "APIs"],
  },
];

export default function PlatformCards() {
  return (
    <section className={styles.sec}>
      <div className={styles.inner}>
        <motion.span
          className={styles.pill}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <i /> Three platforms, one standard
        </motion.span>

        <h2 className={styles.h2}>
          <RevealText
            text="Three ways to build a website that sells."
            accent={["website", "that", "sells."]}
            stagger={0.08}
          />
        </h2>

        <p className={styles.sub}>
          <RevealText
            text="Shopify, WordPress or custom code. Every website is designed, built and launched by one team."
            stagger={0.03}
            delay={0.35}
          />
        </p>

        <div className={styles.grid}>
          {CARDS.map((c, i) => {
            const base = 0.55 + i * 0.18;
            return (
              <motion.article
                key={c.label}
                className={styles.card}
                initial={{ opacity: 0, y: 170 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, ease: EASE, delay: i * 0.18 }}
              >
                <motion.div
                  className={styles.art}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.3 + i * 0.18 }}
                >
                  <c.Art />
                </motion.div>

                <div className={styles.body}>
                  <span className={styles.label}>
                    <RevealText text={c.label} delay={base} stagger={0.09} />
                  </span>

                  <h3 className={styles.cTitle}>
                    <RevealText text={c.title} delay={base + 0.1} stagger={0.09} />
                  </h3>

                  <p className={styles.cText}>
                    <RevealText text={c.text} delay={base + 0.25} stagger={0.025} />
                  </p>

                  <motion.div
                    className={styles.pills}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, ease: EASE, delay: base + 0.9 }}
                  >
                    {c.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}