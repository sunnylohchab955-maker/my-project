"use client";

import styles from "./services.module.css";
import Image from "next/image";

const services = [
  {
    title: "Website Design",
    desc: "Modern, conversion-focused UI/UX websites",
    img: "/services/web.jpg",
  },
  {
    title: "Custom Software",
    desc: "Tailored systems built for your business",
    img: "/services/dev.jpg",
  },
  {
    title: "App Development",
    desc: "iOS & Android apps that scale",
    img: "/services/app.jpg",
  },
  {
    title: "SEO",
    desc: "Rank higher and grow organically",
    img: "/services/seo.jpg",
  },
  {
    title: "Google Ads",
    desc: "High-performance PPC campaigns",
    img: "/services/ads.jpg",
  },
  {
    title: "Meta Ads",
    desc: "Social ads that convert",
    img: "/services/marketing.jpg",
  },
  {
    title: "Product Shoot",
    desc: "Premium visuals for your brand",
    img: "/services/shoot.jpg",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className={styles.hero}>
        <div className={styles.bg}></div>

        <div className={styles.container}>
          <span className={styles.label}>SERVICES</span>

          <h1 className={styles.heading}>
            Everything You Need <br />
            <span>To Grow Digitally.</span>
          </h1>

          <p className={styles.subtext}>
            From design to development and marketing — we build complete digital
            systems that help your business scale faster and smarter.
          </p>

          <div className={styles.scroll}>
            <span>Scroll</span>
            <div className={styles.line}></div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className={styles.servicesSection}>
        <div className={styles.servicesWrap}>

          {services.map((item, i) => (
            <div key={i} className={styles.serviceCard}>

              {/* LEFT */}
              <div className={styles.serviceContent}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>

                <div className={styles.link}>
                  Explore <span>↗</span>
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className={styles.serviceVisual}>
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className={styles.image}
                />
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className={styles.why}>
  <div className={styles.whyContainer}>

    <span className={styles.whyLabel}>WHY CHOOSE US</span>

    <h2>
      Not Just Services. <br />
      <span>Real Growth Systems.</span>
    </h2>

    <p className={styles.whySub}>
      We don’t just deliver projects — we build systems that drive long-term
      results, scale your business, and maximize ROI.
    </p>

    <div className={styles.whyGrid}>
      {[
        {
          title: "Strategy-First",
          desc: "Every project starts with deep research and planning.",
          icon: "⚡",
        },
        {
          title: "Performance Driven",
          desc: "We focus on results, not just design aesthetics.",
          icon: "📈",
        },
        {
          title: "End-to-End Execution",
          desc: "From idea to launch — everything handled in-house.",
          icon: "🧩",
        },
      ].map((item, i) => (
        <div key={i} className={styles.whyCard}>
          <div className={styles.icon}>{item.icon}</div>
          <h4>{item.title}</h4>
          <p>{item.desc}</p>
        </div>
      ))}
    </div>

  </div>
</section>

      {/* ================= CTA ================= */}
     <section className={styles.cta}>
  <div className={styles.ctaWrap}>

    <span className={styles.ctaLabel}>LET’S BUILD</span>

    <h2>
      Ready to Turn Your Idea Into <br />
      <span>Real Results?</span>
    </h2>

    <p>
      Let’s discuss your project and build something powerful,
      scalable, and designed to grow your business.
    </p>

    <div className={styles.ctaBtn}>
  <span className={styles.top}>Start Your Project</span>
  <span className={styles.bottom}>Let’s Go →</span>
</div>

  </div>
</section>
    </>
  );
}