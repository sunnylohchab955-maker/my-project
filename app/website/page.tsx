"use client";

import styles from "./webdesign.module.css";
import { motion } from "framer-motion";
import Link from "next/link";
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

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.2,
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
          <span className={styles.label}>WEBSITE DESIGN</span>

          <motion.h1
            className={styles.heading}
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
            We Design Websites <br />
            That <span>Convert & Scale.</span>
          </motion.h1>

          <motion.p
            className={styles.subtext}
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
            Not just beautiful websites — we create high-performing digital
            experiences designed to generate leads, increase conversions, and
            grow your business.
          </motion.p>

          <div className={styles.scroll}>
            <span>Scroll</span>
            <div className={styles.line}></div>
          </div>
        </div>
      </section>

      {/* ================= TRUST ================= */}

{/* ================= TRUST ================= */}
<section className={styles.trust}>
  <motion.div
    className={styles.trustWrap}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    variants={stagger}
  >
    {[
      {
        title: "Fast Performance",
        desc: "Optimized for speed & lightning-fast loading",
        icon: (
          <svg viewBox="0 0 24 24">
            <path d="M3 13h10l-3 8 11-12H11l3-8z" />
          </svg>
        ),
      },
      {
        title: "Conversion Focused",
        desc: "Designed to turn visitors into customers",
        icon: (
          <svg viewBox="0 0 24 24">
            <path d="M4 20l6-12 4 8 6-12" />
          </svg>
        ),
      },
      {
        title: "Fully Responsive",
        desc: "Perfect experience across all devices",
        icon: (
          <svg viewBox="0 0 24 24">
            <rect x="4" y="5" width="16" height="10" rx="2" />
            <rect x="9" y="17" width="6" height="2" rx="1" />
          </svg>
        ),
      },
      {
        title: "SEO Optimized",
        desc: "Built to rank and grow organically",
        icon: (
          <svg viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="6" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
        ),
      },
    ].map((item, i) => (
      <motion.div
        key={i}
        className={styles.trustCard}
        variants={fadeUp}
        whileHover={{ y: -8, scale: 1.03 }}
      >
        <div className={styles.icon}>{item.icon}</div>
        <h4>{item.title}</h4>
        <p>{item.desc}</p>
      </motion.div>
    ))}
  </motion.div>
</section>
     


{/* ================= TYPES ================= */}
<section className={styles.types}>
  <div className={styles.typesWrap}>

    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      Services We Offer
    </motion.h2>

    <div className={styles.typeList}>
      {[
        {
          title: "eCommerce Stores",
          desc: "Conversion-focused stores designed to maximize revenue and user experience.",
          img: "/web/ecommerce.jpg",
          link: "/services/ecommerce",
        },
        {
          title: "Business Websites",
          desc: "Professional websites that build credibility and convert visitors into clients.",
          img: "/web/business.jpg",
          link: "/services/business",
        },
        {
          title: "Landing Pages",
          desc: "High-performance landing pages built for marketing campaigns and ads.",
          img: "/web/landing.jpg",
          link: "/services/landing",
        },
        {
          title: "Website Redesign",
          desc: "Modern upgrades that improve performance, UX & brand feel.",
          img: "/web/redesign.jpg",
          link: "/services/redesign",
        },
      ].map((item, i) => (
        <motion.a
          key={i}
          href={item.link}
          className={styles.typeRow}

          /* 🔥 ENTRY ANIMATION */
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}

          transition={{
            duration: 0.6,
            ease: "easeOut",
            delay: i * 0.12, /* stagger effect */
          }}
        >

          <div className={styles.rowContent}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>

          <div className={styles.rowImage}>
            <img src={item.img} alt={item.title} />
          </div>

          <div className={styles.arrowCircle}>
            <span>→</span>
          </div>

        </motion.a>
      ))}
    </div>

  </div>
</section>


{/* ================= WHY ================= */}
<section className={styles.why}>

  <h2>Why Brands Choose Us</h2>


  <div className={styles.whyWrap}>

    {/* LEFT BIG */}
    <div className={styles.mainBlock}>
      <div className={styles.mainImage}>
        <img src="/web/strategy.jpg" alt="strategy" />
      </div>

      <div className={styles.mainContent}>
        <span>01</span>
        <h3>We Think Before We Design</h3>
        <p>
          Every decision is driven by strategy, data, and business goals —
          not just visuals. We build websites that actually convert.
        </p>
      </div>
    </div>

    {/* RIGHT STACK */}
    <div className={styles.sideWrap}>

      <div className={styles.sideItem}>
        <div className={styles.sideImg}>
          <img src="/web/performance.jpg" />
        </div>
        <div>
          <span>02</span>
          <h4>Built for Performance</h4>
          <p>Speed, UX, and conversions are engineered into every build.</p>
        </div>
      </div>

      <div className={styles.sideItem}>
        <div className={styles.sideImg}>
          <img src="/web/execution.jpg" />
        </div>
        <div>
          <span>03</span>
          <h4>Execution Without Gaps</h4>
          <p>From idea to launch — everything handled in one place.</p>
        </div>
      </div>


      <div className={styles.sideItem}>
        <div className={styles.sideImg}>
          <img src="/web/end.jpg" />
        </div>
        <div>
          <span>04</span>
          <h4>End-to-End Execution</h4>
          <p>From idea to launch — everything handled seamlessly under one process.</p>
        </div>
      </div>

    </div>

  </div>
</section>

{/*=====portfolio=====*/}

{/*=====portfolio=====*/}
<section className={styles.portfolio}>

  <div className={styles.portfolioWrap}>

    <div className={styles.portfolioHead}>
      <div>
        <span>SHOWCASING OUR IMPACT</span>
        <h2>OUR PORTFOLIO SHOWCASE</h2>
      </div>

      <div className={styles.navBtns}>
        <button onClick={() => scroll("left")}>←</button>
        <button onClick={() => scroll("right")}>→</button>
        
      </div>
    </div>

    <div className={styles.sliderOuter}>
      <div className={styles.slider} ref={sliderRef}>

        {[
          {
            title: "El Bharat Law LLP",
            category: "Law Firm",
            image: "/portfolio/elbharat.jpg",
            url: "https://elbharatlawllp.com/",
          },
          {
            title: "Aditya Mishra",
            category: "Lawyer",
            image: "/portfolio/aditya.png",
            url: "https://advocateadityamishra.com/",
          },
          {
            title: "Creative Shift",
            category: "Marketing Agency",
            image: "/portfolio/creativeshift.png",
            url: "https://creativeshift.in/",
          },
          {
            title: "Elegant Jewellery",
            category: "Jewellery",
            image: "/portfolio/elegent.png",
            url: "https://elegantfinejewellery.com/",
          },
          {
            title: "Logan College",
            category: "Education",
            image: "/portfolio/college.png",
            url: "https://logancollege.ca/",
          },
        ].map((item, i) => (
          <a
            key={i}
            href={item.url}
            target="_blank"
            className={styles.card}
          >
            <img src={item.image} alt={item.title} />

            <div className={styles.overlay}>
              <p>{item.category}</p>
              <h3>{item.title}</h3>
            </div>
          </a>
        ))}

      </div>
    </div>

  </div>

</section>



{/* ================= MARQUEE ================= */}
<section className={styles.marquee}>

  <div className={styles.marqueeTrack}>
    {[...Array(2)].map((_, loop) => (
      <div key={loop} className={styles.marqueeContent}>
        {[
          "Premium UI/UX",
          "Performance Focused",
          "Fast Loading Websites",
          "SEO Optimized",
          "High Conversion Design",
          "Mobile First Approach",
        ].map((item, i) => (
          <div key={i} className={styles.marqueeItem}>
            <span className={styles.text}>{item}</span>
            <div className={styles.ring}></div>
          </div>
        ))}
      </div>
    ))}
  </div>

</section>
      {/* ================= CTA ================= */}
      <section className={styles.ctaSection}>
        <motion.h2
          initial="hidden"
          whileInView="show"
          variants={fadeUp}
        >
          Ready to Build a <span>High-Converting Website?</span>
        </motion.h2>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link href="/contact" className={styles.ctaBtn}>
            Start Your Project →
          </Link>
        </motion.div>
      </section>
    </>
  );
}