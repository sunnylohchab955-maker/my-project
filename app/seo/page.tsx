"use client";

import styles from "./seo.module.css";
import { motion } from "framer-motion";
import { useState, useRef } from "react";


/* ================= ANIMATIONS ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function WebDesignPage() {
  const [open, setOpen] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: dir === "left" ? -450 : 450,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ================= HERO ================= */}
      <section className={styles.hero}>
        <div className={styles.bg}></div>

        <div className={styles.container}>
          <span className={styles.label}>SEO Service</span>

          <motion.h1
            className={styles.heading}
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
             Rank Higher. <br />
  Generate More <span>Organic Lead</span>
          </motion.h1>

          <motion.p
            className={styles.subtext}
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
             We help businesses dominate search results through strategic SEO,
  technical optimization, content marketing, and authority building.
  Drive sustainable traffic, quality leads, and long-term growth with
  data-driven SEO strategies tailored to your business.
          </motion.p>

          <div className={styles.scroll}>
            <span>Explore</span>
            <div className={styles.line}></div>
          </div>
        </div>
      </section>

    </>
  );
}