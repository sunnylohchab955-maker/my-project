"use client";

import Header from "./components/Header";

import styles from "./page.module.css";
import { useEffect, useRef } from "react";



export default function Home() {

  const heroSliderRef = useRef<HTMLDivElement>(null);
  const x = useRef(0);
const direction = useRef(1);
const lastScroll = useRef(0);

  const scroll = (direction: "left" | "right") => {
    if (!heroSliderRef.current) return;

    heroSliderRef.current.scrollBy({
      left: direction === "left" ? -420 : 420,
      behavior: "smooth",
    });
  };

useEffect(() => {

  let frame: number;

  const animate = () => {

    if (!heroSliderRef.current) return;

    const speed = 2.2;

    x.current += direction.current * speed;

   const trackWidth =
  heroSliderRef.current.scrollWidth / 2;

if (x.current <= -trackWidth) {
  x.current = 0;
}

if (x.current >= 0) {
  x.current = -trackWidth;
}

    heroSliderRef.current.style.transform =
      `translateX(${x.current}px)`;

    frame = requestAnimationFrame(animate);

  };

  const handleScroll = () => {

    const current = window.scrollY;

    direction.current =
      current > lastScroll.current ? -1 : 1;

    lastScroll.current = current;

  };

  window.addEventListener("scroll", handleScroll);

  animate();


  
  return () => {

    cancelAnimationFrame(frame);

    window.removeEventListener(
      "scroll",
      handleScroll
    );

  };

}, []);

  return (


    <>
      <Header />

   <main className={styles.hero}>

  <div className={styles.heroGrid}></div>

  <div
    className={`${styles.heroGlow} ${styles.heroGlowLeft}`}
  ></div>

  <div
    className={`${styles.heroGlow} ${styles.heroGlowRight}`}
  ></div>

  <section className={styles.heroContainer}>

  {/* Badge */}

  <div className={styles.heroBadge}>
    <span className={styles.badgeDot}></span>
    Premium Digital Agency • Since 2026
  </div>

  {/* Heading */}

  <h1 className={styles.heroTitle}>
    Websites That <span>Elevate Brands.</span>
    <br />
    Drive Real Growth.
  </h1>

  {/* Description */}

  <p className={styles.heroDescription}>
    LeviconX designs and develops premium websites,
    high-performance web applications, AI solutions,
    and digital experiences that help ambitious
    businesses stand out and scale faster.
  </p>

  {/* Buttons */}

  <div className={styles.heroButtons}>

    <a
      href="/contact"
      className={styles.btnPrimary}
    >
      Start Your Project

      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M7 17L17 7M17 7H9M17 7V15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

    </a>

    <a
      href="/portfolio"
      className={styles.btnSecondary}
    >
      View Portfolio
    </a>

  </div>

</section>
{/* Portfolio Slider */}

<div className={styles.heroSlider}>

  <div
    ref={heroSliderRef}
    className={styles.sliderTrack}
  >

    <div className={styles.slideCard}>
      <img
        src="/images/part1.avif"
        alt="Project 1"
        className={styles.slideImage}
      />
    </div>

    <div className={styles.slideCard}>
      <img
        src="/images/part2.avif"
        alt="Project 2"
        className={styles.slideImage}
      />
    </div>

    <div className={styles.slideCard}>
      <img
        src="/images/part3.avif"
        alt="Project 3"
        className={styles.slideImage}
      />
    </div>

    {/* Duplicate cards */}

    <div className={styles.slideCard}>
      <img
        src="/images/part1.avif"
        alt="Project 4"
        className={styles.slideImage}
      />
    </div>

    <div className={styles.slideCard}>
      <img
        src="/images/part2.avif"
        alt="Project 5"
        className={styles.slideImage}
      />
    </div>

    <div className={styles.slideCard}>
      <img
        src="/images/part3.avif"
        alt="Project 6"
        className={styles.slideImage}
      />
    </div>

  </div>

</div>

</main>

{/*====================================
        SERVICES
=====================================*/}



<section className={styles.services}>

  {/* =====================================
        SERVICES HEADER
  ====================================== */}

 <div className={styles.servicesHeader}>

  <div className={styles.sectionTag}>
    OUR SERVICES
  </div>

  <h2 className={styles.servicesTitle}>
    Digital Solutions That{" "}
    <span>Drive Growth.</span>
  </h2>

  <p className={styles.servicesDescription}>
    From websites and software to design, branding and
    digital marketing — we build experiences that move
    your business forward.
  </p>

</div>


  {/* =====================================
        SERVICES GRID
        2 COLUMNS × 4 ROWS
  ====================================== */}

  <div className={styles.servicesGrid}>


    {/* =================================
          01 — WEBSITE
    ================================== */}

    <div className={styles.serviceItem}>

      <div className={styles.serviceIcon}>
     <img
     src="/images/services/website.png"
     alt="Website Designing"
      />
    </div>


      <div className={styles.serviceInfo}>

        <span className={styles.serviceNumber}>
          01.
        </span>

        <h3>
          Website Designing
        </h3>

        <p>
          Crafting premium,
          <br />
          high-converting websites.
        </p>

      </div>


      <div className={styles.serviceArrow}>
        →
      </div>

    </div>


    {/* =================================
          02 — UI / UX
    ================================== */}

    <div className={styles.serviceItem}>

      <div className={styles.serviceIcon}>
  <img
    src="/images/services/ui-ux.png"
    alt="UI UX Design"
  />
</div>


      <div className={styles.serviceInfo}>

        <span className={styles.serviceNumber}>
          02.
        </span>

        <h3>
          UI / UX Design
        </h3>

        <p>
          Beautiful, user-focused
          <br />
          digital experiences.
        </p>

      </div>


      <div className={styles.serviceArrow}>
        →
      </div>

    </div>


    {/* =================================
          03 — CUSTOM SOFTWARE
    ================================== */}

    <div className={styles.serviceItem}>

      <div className={styles.serviceIcon}>
  <img
    src="/images/services/software.png"
    alt="Custom Software Development"
  />
</div>


      <div className={styles.serviceInfo}>

        <span className={styles.serviceNumber}>
          03.
        </span>

        <h3>
          Custom Software Development
        </h3>

        <p>
          Scalable web applications
          <br />
          and business solutions.
        </p>

      </div>


      <div className={styles.serviceArrow}>
        →
      </div>

    </div>


    {/* =================================
          04 — BRANDING
    ================================== */}

    <div className={styles.serviceItem}>

      <div className={styles.serviceIcon}>
  <img
    src="/images/services/branding.png"
    alt="Branding and Identity"
  />
</div>


      <div className={styles.serviceInfo}>

        <span className={styles.serviceNumber}>
          04.
        </span>

        <h3>
          Branding & Identity
        </h3>

        <p>
          Build a memorable and
          <br />
          consistent brand presence.
        </p>

      </div>


      <div className={styles.serviceArrow}>
        →
      </div>

    </div>


    {/* =================================
          05 — SEO
    ================================== */}

    <div className={styles.serviceItem}>

      <div className={styles.serviceIcon}>
  <img
    src="/images/services/seo.png"
    alt="SEO"
  />
</div>

      <div className={styles.serviceInfo}>

        <span className={styles.serviceNumber}>
          05.
        </span>

        <h3>
          SEO
        </h3>

        <p>
          Increase visibility and
          <br />
          grow organic traffic.
        </p>

      </div>


      <div className={styles.serviceArrow}>
        →
      </div>

    </div>


    {/* =================================
          06 — GOOGLE ADS
    ================================== */}

    <div className={styles.serviceItem}>

      <div className={styles.serviceIcon}>
  <img
    src="/images/services/google-ads.png"
    alt="Google Ads"
  />
</div>

      <div className={styles.serviceInfo}>

        <span className={styles.serviceNumber}>
          06.
        </span>

        <h3>
          Google Ads
        </h3>

        <p>
          Generate qualified leads
          <br />
          through paid search.
        </p>

      </div>


      <div className={styles.serviceArrow}>
        →
      </div>

    </div>


    {/* =================================
          07 — META ADS
    ================================== */}

    <div className={styles.serviceItem}>

      <div className={styles.serviceIcon}>
  <img
    src="/images/services/meta-ads.png"
    alt="Meta Ads"
  />
</div>


      <div className={styles.serviceInfo}>

        <span className={styles.serviceNumber}>
          07.
        </span>

        <h3>
          Meta Ads
        </h3>

        <p>
          Reach and convert audiences
          <br />
          on Facebook & Instagram.
        </p>

      </div>


      <div className={styles.serviceArrow}>
        →
      </div>

    </div>


    {/* =================================
          08 — PRODUCT PHOTOGRAPHY
    ================================== */}

    <div className={styles.serviceItem}>

      <div className={styles.serviceIcon}>
  <img
    src="/images/services/photography.png"
    alt="Product Photography"
  />
</div>


      <div className={styles.serviceInfo}>

        <span className={styles.serviceNumber}>
          08.
        </span>

        <h3>
          Product Photography
        </h3>

        <p>
          Professional visuals that
          <br />
          elevate your brand.
        </p>

      </div>


      <div className={styles.serviceArrow}>
        →
      </div>

    </div>

  </div>

</section>





<section className={styles.ideaImpact}>

  <div className={styles.ideaContainer}>

    {/* HEADER */}

    <div className={styles.ideaHeader}>

      <div className={styles.ideaTag}>
        <span></span>
        OUR APPROACH
      </div>

      <h2>
        From Idea
        <br />
        <span>to Impact.</span>
      </h2>

      <p>
        Every great digital experience starts with an idea.
        We turn that idea into something people can see,
        use and remember.
      </p>

    </div>


    {/* JOURNEY */}

    <div className={styles.ideaJourney}>

      {/* CONNECTING LINE */}

      <div className={styles.journeyLine}>
        <div className={styles.journeyProgress}></div>
      </div>


      {/* 01 */}

      <div className={styles.journeyStep}>

        <div className={styles.journeyDot}>
          <span>01</span>
        </div>

        <div className={styles.journeyContent}>

          <span className={styles.journeySmall}>
            START
          </span>

          <h3>
            Idea
          </h3>

          <p>
            Understanding your vision, goals and
            what you want to achieve.
          </p>

        </div>

      </div>


      {/* 02 */}

      <div className={styles.journeyStep}>

        <div className={styles.journeyDot}>
          <span>02</span>
        </div>

        <div className={styles.journeyContent}>

          <span className={styles.journeySmall}>
            DIRECTION
          </span>

          <h3>
            Strategy
          </h3>

          <p>
            Turning ideas into a clear digital
            direction built around your business.
          </p>

        </div>

      </div>


      {/* 03 */}

      <div className={styles.journeyStep}>

        <div className={styles.journeyDot}>
          <span>03</span>
        </div>

        <div className={styles.journeyContent}>

          <span className={styles.journeySmall}>
            CREATION
          </span>

          <h3>
            Design
          </h3>

          <p>
            Creating interfaces and experiences
            that feel as good as they look.
          </p>

        </div>

      </div>


      {/* 04 */}

      <div className={styles.journeyStep}>

        <div className={styles.journeyDot}>
          <span>04</span>
        </div>

        <div className={styles.journeyContent}>

          <span className={styles.journeySmall}>
            DEVELOPMENT
          </span>

          <h3>
            Build
          </h3>

          <p>
            Bringing the experience to life with
            clean, scalable technology.
          </p>

        </div>

      </div>


      {/* 05 */}

      <div className={styles.journeyStep}>

        <div className={styles.journeyDot}>
          <span>05</span>
        </div>

        <div className={styles.journeyContent}>

          <span className={styles.journeySmall}>
            RESULT
          </span>

          <h3>
            Impact
          </h3>

          <p>
            Launching a digital experience built
            to create real value and grow.
          </p>

        </div>

      </div>

    </div>


    {/* BOTTOM STATEMENT */}

    <div className={styles.ideaBottom}>

      <div className={styles.ideaBottomLine}></div>

      <p>
        Your idea is the starting point.
        <span> Everything after that, we build together.</span>
      </p>

    </div>

  </div>

</section>



{/* =====================================
      CAPABILITIES MARQUEE
===================================== */}

<section className={styles.capabilitiesMarquee}>

  <div className={styles.marqueeTrack}>

    {/* SET 1 */}

    <div className={styles.marqueeItem}>
      <span>Web Design</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Shopify</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Custom Software</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>UI / UX</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>SEO</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Google Ads</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Meta Ads</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Branding</span>
      <i></i>
    </div>


    {/* DUPLICATE SET */}

    <div className={styles.marqueeItem}>
      <span>Web Design</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Shopify</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Custom Software</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>UI / UX</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>SEO</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Google Ads</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Meta Ads</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Branding</span>
      <i></i>
    </div>

  </div>

</section>

{/* =====================================
      FROM IDEA TO IMPACT
===================================== */}
{/* =====================================
      PORTFOLIO / CASE STUDIES
====================================== */}

{/* =====================================
      PORTFOLIO / CASE STUDIES
===================================== */}

<section className={styles.portfolio}>

  {/* =====================================
        HEADER
  ===================================== */}

  <div className={styles.portfolioHeader}>

    <div className={styles.portfolioTag}>
      <span>✦</span>
      Case Studies
    </div>

    <h2 className={styles.portfolioTitle}>
      Selected Success
      <span> Stories.</span>
    </h2>

    <p className={styles.portfolioDescription}>
      A selection of digital experiences we’ve designed and
      developed for ambitious brands and organizations.
    </p>

  </div>


  {/* =====================================
        LOGAN COLLEGE
  ===================================== */}

  <article className={styles.caseStudy}>

    {/* LEFT CONTENT */}

    <div className={styles.caseContent}>

      <div className={styles.caseNumber}>
        01
        <span></span>
      </div>

      <h3 className={styles.caseTitle}>
        Logan College
      </h3>

      <p className={styles.caseCategory}>
        Educational Institution Website
      </p>

      <p className={styles.caseDescription}>
        A modern digital platform for Logan College combining
        an institutional website with a custom-built student
        management portal.
      </p>


      {/* TAGS */}

      <div className={styles.caseTags}>

        <span>WordPress</span>
        <span>PHP</span>
        <span>MySQL</span>
        <span>Custom Portal</span>

      </div>


      {/* FEATURES */}

      <div className={styles.caseFeatures}>

        <div className={styles.caseFeature}>

          <div className={styles.featureIcon}>
            <span>♙</span>
          </div>

          <div>
            <strong>Custom Student</strong>
            <small>Portal</small>
          </div>

        </div>


        <div className={styles.caseFeature}>

          <div className={styles.featureIcon}>
            <span>♙</span>
          </div>

          <div>
            <strong>Teacher</strong>
            <small>Dashboard</small>
          </div>

        </div>


        <div className={styles.caseFeature}>

          <div className={styles.featureIcon}>
            <span>♙</span>
          </div>

          <div>
            <strong>LOA & Document</strong>
            <small>Management</small>
          </div>

        </div>

      </div>


      {/* CASE LINK */}

      <a
        href="/portfolio/logan-college"
        className={styles.caseLink}
      >
        View Case Study
        <span>→</span>
      </a>

    </div>


    {/* RIGHT VISUAL */}

    <div className={styles.caseVisual}>

      <img
        src="/images/logan.png"
        alt="Logan College website and custom student portal"
        className={styles.caseImage}
      />

    </div>

  </article>


  {/* =====================================
        ELANCIA
  ===================================== */}

  <article
    className={`${styles.caseStudy} ${styles.caseStudyReverse}`}
  >

    {/* LEFT VISUAL */}

    <div className={styles.caseVisual}>

      <img
        src="/images/elancia.png"
        alt="Elancia Shopify e-commerce website"
        className={styles.caseImage}
      />

    </div>


    {/* RIGHT CONTENT */}

    <div className={styles.caseContent}>

      <div className={styles.caseNumber}>
        02
        <span></span>
      </div>

      <h3 className={styles.caseTitle}>
        Elancia
      </h3>

      <p className={styles.caseCategory}>
        Fashion & Lifestyle — Shopify Store
      </p>

      <p className={styles.caseDescription}>
        A premium Shopify e-commerce experience for a modern
        activewear brand, focused on strong visuals, seamless
        shopping and mobile-first performance.
      </p>


      {/* TAGS */}

      <div className={styles.caseTags}>

        <span>Shopify</span>
        <span>Liquid</span>
        <span>UI / UX Design</span>
        <span>E-commerce</span>

      </div>


      {/* FEATURES */}

      <div className={styles.caseFeatures}>

        <div className={styles.caseFeature}>

          <div className={styles.featureIcon}>
            <span>♧</span>
          </div>

          <div>
            <strong>Custom Shopify</strong>
            <small>Store</small>
          </div>

        </div>


        <div className={styles.caseFeature}>

          <div className={styles.featureIcon}>
            <span>▯</span>
          </div>

          <div>
            <strong>Mobile Optimized</strong>
            <small>Experience</small>
          </div>

        </div>


        <div className={styles.caseFeature}>

          <div className={styles.featureIcon}>
            <span>◉</span>
          </div>

          <div>
            <strong>Secure & Fast</strong>
            <small>Checkout</small>
          </div>

        </div>

      </div>


      {/* CASE LINK */}

      <a
        href="/portfolio/elancia"
        className={styles.caseLink}
      >
        View Case Study
        <span>→</span>
      </a>

    </div>

  </article>


  {/* =====================================
        CTA
  ===================================== */}

  <div className={styles.portfolioCTA}>

    <div className={styles.portfolioCTALeft}>

      <div className={styles.ctaIcon}>
        ↗
      </div>

      <div>

        <span>
          Have a project in mind?
        </span>

        <h3>
          Let’s build something
          <strong> remarkable.</strong>
        </h3>

      </div>

    </div>


    <a
      href="/contact"
      className={styles.portfolioCTAButton}
    >
      Start Your Project
      <span>↗</span>
    </a>

  </div>

</section>
 
    </>
  );
}

