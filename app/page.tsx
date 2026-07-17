"use client";

import Header from "./components/Header";
import { motion } from "framer-motion";
import styles from "./page.module.css";


const brands = [
  "Google",
  "Adobe",
  "Microsoft",
  "Shopify",
  "Stripe",
  "Sony",
];

export default function Home() {
  return (
    <>
      <Header />

      <main className="hero">

        {/* Background */}

        <div className="heroGrid"></div>
        <div className="heroGlow heroGlowOne"></div>
        <div className="heroGlow heroGlowTwo"></div>

        <section className="heroContainer">

          {/* LEFT */}

          <div className="heroContent">

            <div className="heroBadge">

              <span className="badgeDot"></span>

              Available Worldwide

            </div>

            <h1>

              Crafting

              <span> Digital Products </span>

              For The Future.

            </h1>

            <p>

              LeviconX builds premium websites, software,
              AI automation and digital experiences that
              transform ambitious businesses into industry leaders.

            </p>

            <div className="heroButtons">

              <a href="/contact" className="btnPrimary">

                Start Project

              </a>

              <a href="/portfolio" className="btnSecondary">

                View Work →

              </a>

            </div>

            <div className="heroTrust">

              <div className="trustImages">

                <span></span>
                <span></span>
                <span></span>

              </div>

              <div>

                <strong>120+</strong>

                <p>Businesses trust LeviconX</p>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="heroVisual">

            <div className="visualGlow"></div>

            <div className="visualCircle">

              <div className="ring ring1"></div>
              <div className="ring ring2"></div>
              <div className="ring ring3"></div>

              <div className="centerOrb"></div>

              <span className="particle p1"></span>
              <span className="particle p2"></span>
              <span className="particle p3"></span>
              <span className="particle p4"></span>
              <span className="particle p5"></span>

            </div>

          </div>

        </section>

        {/* BRAND STRIP */}

        <section className="brandSection">

          <p>Trusted by leading companies</p>

          <div className="brandRow">

            {brands.map((brand) => (

              <span key={brand}>{brand}</span>

            ))}

          </div>

        </section>

         </main>

        {/* Services we offer   */}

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




{/* ================= MARQUEE ================= */}
<section className="marquee">

  <div className="marqueeTrack">
    {[...Array(2)].map((_, loop) => (
      <div key={loop} className="marqueeContent">
        {[
          "Premium UI/UX",
          "Performance Focused",
          "Fast Loading Websites",
          "SEO Optimized",
          "High Conversion Design",
          "Mobile First Approach",
        ].map((item, i) => (
          <div key={i} className="marqueeItem">
            <span className="text">{item}</span>
            <div className="ring"></div>
          </div>
        ))}
      </div>
    ))}
  </div>

</section>

{/* ================= ABOUT ================= */}


     

      
    </>
  );
}