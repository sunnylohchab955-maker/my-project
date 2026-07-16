"use client";

import styles from "./custom.module.css";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import Link from "next/link"; // ✅ FIXED POSITION

/* ================= ANIMATIONS ================= */
import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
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
          <span className={styles.label}>Custom Software</span>

          <motion.h1
            className={styles.heading}
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
            We Build Systems <br />
            That <span>Power Your Business</span>
          </motion.h1>

          <motion.p
            className={styles.subtext}
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
            From internal dashboards to scalable platforms — we design and develop
            custom software tailored to your workflows, operations, and growth.
            Built for performance, flexibility, and long-term scalability.
          </motion.p>

          <div className={styles.scroll}>
            <span>Explore</span>
            <div className={styles.line}></div>
          </div>
        </div>
      </section>

      {/* ================= BUILD ================= */}
      <section className={styles.build}>
        <div className={styles.buildWrap}>

          {/* HEADER */}
          <div className={styles.buildTop}>
            <div>
              <h2>What We Build</h2>
              <p className={styles.sub}>
                High-performance digital products engineered for scale,
                automation, and real business growth.
              </p>
            </div>

            {/* ROTATING CONTACT CTA */}
         <Link href="/contact" className={styles.contactCircle}>
  
  <svg viewBox="0 0 200 200" className={styles.circleText}>
    <defs>
      <path
        id="circlePath"
        d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
      />
    </defs>

    <text>
      <textPath
        href="#circlePath"
        startOffset="0%"
      >
        CONTACT • CONTACT • CONTACT • CONTACT •  CONTACT • CONTACT •
      </textPath>
    </text>
  </svg>

  <span className={styles.arrow}>→</span>

</Link>
          </div>

          {/* GRID */}
          <div className={styles.buildGrid}>
            {[
              {
                title: "SaaS Platforms",
                desc: "Scalable web applications built for long-term growth and user management.",
              },
              {
                title: "Custom Dashboards",
                desc: "Real-time data dashboards to manage and monitor your business operations.",
              },
              {
                title: "CRM / ERP Systems",
                desc: "Centralized systems to manage customers, workflows, and internal processes.",
              },
              {
                title: "Automation Tools",
                desc: "Reduce manual work with smart automation tailored to your workflow.",
              },
              {
                title: "API Integrations",
                desc: "Connect third-party tools, services, and internal systems seamlessly.",
              },
              {
                title: "Admin Panels",
                desc: "Powerful backend systems to control and manage your platform easily.",
              },
            ].map((item, i) => (
              <div key={i} className={styles.buildItem}>
                <span className={styles.index}>0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* ================= MARQUEE ================= */}
<section className={styles.marqueeSection}>

  <div className={styles.marqueeWrap}>
    <div className={styles.marqueeTrack}>

      {[
        "SaaS Development",
        "Custom Dashboards",
        "CRM Systems",
        "ERP Solutions",
        "Automation Tools",
        "API Integrations",
        "Admin Panels",
        "AI Workflows",
        "Cloud Applications",
        "Business Platforms",
      ].map((item, i) => (
        <div key={i} className={styles.marqueeItem}>
          <span>{item}</span>

          {/* ROTATING ICON */}
          <div className={styles.spinIcon}>
            ✦
          </div>
        </div>
      ))}

      {/* DUPLICATE FOR SMOOTH LOOP */}
      {[
        "SaaS Development",
        "Custom Dashboards",
        "CRM Systems",
        "ERP Solutions",
        "Automation Tools",
        "API Integrations",
        "Admin Panels",
        "AI Workflows",
        "Cloud Applications",
        "Business Platforms",
      ].map((item, i) => (
        <div key={`copy-${i}`} className={styles.marqueeItem}>
          <span>{item}</span>

          <div className={styles.spinIcon}>
            ✦
          </div>
        </div>
      ))}

    </div>
  </div>

</section>



{/* ================= WHY CHOOSE US ================= */}

<section className={styles.whySection}>

  {/* BG GLOW */}
  <div className={styles.bgGlow}></div>

  {/* TOP */}
  <div className={styles.whyTop}>

    {/* LEFT */}
    <div>

      <span className={styles.tag}>
        WHY CLIENTS TRUST US
      </span>

      <h2>
        Built For <span>Performance</span> <br />
        Designed To Scale.
      </h2>

    </div>

    {/* RIGHT */}
    <p>
      We engineer modern software systems focused on automation,
      scalability, enterprise performance, and long-term
      operational growth for businesses ready to scale.
    </p>

  </div>

  {/* CARDS */}
  <div className={styles.whyGrid}>

    {[
      {
        no: "01",
        title: "Scalable Architecture",
        desc: "Software infrastructure designed for future expansion and enterprise-level growth.",
      },

      {
        no: "02",
        title: "Automation Systems",
        desc: "Smart workflows and automations that reduce repetitive operational tasks.",
      },

      {
        no: "03",
        title: "Enterprise Performance",
        desc: "High-performance systems engineered for speed, security, and stability.",
      },

      {
        no: "04",
        title: "Future Ready Platforms",
        desc: "Flexible software ecosystems designed to evolve with your business needs.",
      },

    ].map((item, i) => (

      <div key={i} className={styles.whyCard}>

        {/* BIG NUMBER */}
        <div className={styles.cardNo}>
          {item.no}
        </div>

        {/* ICON */}
        <div className={styles.iconWrap}>
          <div className={styles.iconDot}></div>
        </div>

        {/* CONTENT */}
        <h3>{item.title}</h3>

        <p>{item.desc}</p>

        {/* BOTTOM GOLD LINE */}
        <div className={styles.cardLine}></div>

      </div>

    ))}

  </div>

</section>
{/* ================= PREMIUM GLASS CASE STUDY ================= */}

<section className={styles.caseStudySection}>

  <div className={styles.caseStudyBox}>

    {/* LEFT CONTENT */}

    <div className={styles.caseLeft}>

      <span className={styles.caseTag}>
        FEATURED PROJECT
      </span>

      <div className={styles.caseNo}>
        01.
      </div>

      <h2>
        Logan College <br />
        Student Portal
      </h2>

      <p>
        A custom-built PHP portal designed for educational
        institutions with student dashboards, admin controls,
        attendance tracking, reports, and secure authentication.
      </p>

      {/* FEATURES */}

      <div className={styles.caseFeatures}>

        <div className={styles.caseFeature}>
          Student Dashboard
        </div>

        <div className={styles.caseFeature}>
          Admin Portal
        </div>

        <div className={styles.caseFeature}>
          Reports & Analytics
        </div>

        <div className={styles.caseFeature}>
          Secure Authentication
        </div>

      </div>

      {/* BUTTON */}

      <a href="/contact" className={styles.caseBtn}>

        View Project

        <span>↗</span>

      </a>

    </div>

    {/* RIGHT IMAGE */}

    <div className={styles.caseRight}>

      <img
        src="/web/portal.png"
        alt="Student Portal"
      />

    </div>

  </div>

</section>


{/* ================= PREMIUM CTA ================= */}

<section className={styles.ctaSection}>

  <div className={styles.ctaBox}>

    {/* LEFT */}

    <div className={styles.ctaContent}>

      <span className={styles.ctaTag}>
        LET’S BUILD SOMETHING POWERFUL
      </span>

      <h2>
        Have A Project <br />
        In Mind?
      </h2>

      <p>
        We create premium software systems, portals,
        dashboards, SaaS platforms, and scalable digital
        experiences for modern businesses.
      </p>

    </div>

    {/* RIGHT */}

    <div className={styles.ctaAction}>

      <a href="/contact" className={styles.ctaBtn}>

        Start Your Project

        <span>↗</span>

      </a>

    </div>

  </div>

</section>


    </>
  );
}