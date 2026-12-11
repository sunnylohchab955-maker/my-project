"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  MotionValue,
} from "framer-motion";
import styles from "./ParallaxHero.module.css";

const chips = [
  { label: "Shopify", sub: "Stores that convert", cls: styles.chipShopify, depth: 38, delay: "0s" },
  { label: "Custom Code", sub: "Next.js & web apps", cls: styles.chipCode, depth: 64, delay: "0.8s" },
  { label: "WordPress", sub: "Fast & easy to manage", cls: styles.chipWordpress, depth: 50, delay: "1.4s" },
  { label: "Product Shoot", sub: "Visuals that sell", cls: styles.chipShoot, depth: 78, delay: "0.4s" },
];

const slides = [
  "/images/part1.avif",
  "/images/part2.avif",
  "/images/part3.avif",
];

function Chip({
  label,
  sub,
  cls,
  depth,
  delay,
  mx,
  my,
  scrollYProgress,
}: {
  label: string;
  sub: string;
  cls: string;
  depth: number;
  delay: string;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
}) {
  const yScroll = useTransform(scrollYProgress, [0, 1], [0, -depth * 3]);
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);

  return (
    <motion.div className={`${styles.chipWrap} ${cls}`} style={{ y: yScroll }}>
      <motion.div style={{ x, y }}>
        <div className={styles.chip} style={{ animationDelay: delay }}>
          <span className={styles.chipDot} />
          <strong>{label}</strong>
          <small>{sub}</small>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ParallaxHero() {
  const heroRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // mouse parallax, value from -1 to 1
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 20 });
  const my = useSpring(rawY, { stiffness: 60, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    rawY.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  // scroll layers
  const glowLeftY = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const glowRightY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const sliderY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  // auto slider, reverses with scroll direction
  useEffect(() => {
    let frame = 0;
    let x = 0;
    let dir = 1;
    let last = window.scrollY;

    const onScroll = () => {
      const current = window.scrollY;
      if (current !== last) {
        dir = current > last ? -1 : 1;
        last = current;
      }
    };

    const tick = () => {
      const track = trackRef.current;
      if (track) {
        const half = track.scrollWidth / 2;
        x += dir * 1.4;
        if (x <= -half) x = 0;
        if (x > 0) x = -half;
        track.style.transform = `translateX(${x}px)`;
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // 4 repeats of 3 images = 12 cards, the loop point is at exactly half
  const track = [...slides, ...slides, ...slides, ...slides];

  return (
    <section className={styles.hero} ref={heroRef} onMouseMove={onMove}>
      <motion.div className={styles.grid} style={{ y: gridY }} />
      <motion.div className={`${styles.glow} ${styles.glowLeft}`} style={{ y: glowLeftY }} />
      <motion.div className={`${styles.glow} ${styles.glowRight}`} style={{ y: glowRightY }} />

      {chips.map((c) => (
        <Chip key={c.label} {...c} mx={mx} my={my} scrollYProgress={scrollYProgress} />
      ))}

      <motion.div
        className={styles.container}
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Premium Digital Agency • Since 2026
        </div>

        <h1 className={styles.title}>
          Websites That <span>Elevate Brands.</span>
          <br />
          Drive Real Growth.
        </h1>

        <p className={styles.description}>
          LeviconX designs and develops premium websites, high-performance
          web applications, AI solutions, and digital experiences that help
          ambitious businesses stand out and scale faster.
        </p>

        <div className={styles.buttons}>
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
        </div>
      </motion.div>

      <motion.div className={styles.slider} style={{ y: sliderY }}>
        <div ref={trackRef} className={styles.track}>
          {track.map((src, i) => (
            <div className={styles.slide} key={i}>
              <img src={src} alt={`Project ${(i % slides.length) + 1}`} />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}