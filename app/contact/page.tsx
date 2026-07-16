"use client";

import styles from "./contact.module.css";
import { useState } from "react";

export default function ContactPage() {
  const [active, setActive] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const toggleService = (service: string) => {
    if (selected.includes(service)) {
      setSelected(selected.filter((s) => s !== service));
    } else {
      setSelected([...selected, service]);
    }
  };

  return (
    <>
      {/* ================= HERO ================= */}
 <section className={styles.hero}>
  <div className={styles.bg}></div>

  <div className={styles.container}>
    <span className={styles.label}>START A PROJECT</span>

    <h1 className={styles.heading}>
      Turn Your Idea Into <br />
    <span>Real Impact.</span>
    </h1>

    <p className={styles.subtext}>
        We help ambitious brands build, launch, and grow with high-performing
  websites, apps, and marketing strategies that actually convert.
    </p>

    <div className={styles.scroll}>
      <span>Scroll</span>
      <div className={styles.line}></div>
    </div>
  </div>
</section>

   

    <section className={styles.formSection}>
  <div className={styles.wrapper}>

<div className={styles.content}>

  <span className={styles.small}>CONTACT</span>

  <h2>
    Let’s Create Something <br />
    <span>That Actually Performs.</span>
  </h2>

  <p>
    We partner with ambitious brands to design, build, and scale digital
    experiences that don’t just look good — they deliver real results.
  </p>

  <div className={styles.points}>
    <div>High-converting websites</div>
    <div>Performance-driven marketing</div>
    <div>Scalable digital systems</div>
  </div>

</div>

    {/* RIGHT SIDE FORM */}
    <div className={styles.formBox}>

      {/* your existing form stays SAME */}
      {/* INPUTS */}
      {["name", "email", "phone"].map((field) => (
        <div
          key={field}
          className={`${styles.inputWrap} ${
            active === field ? styles.active : ""
          }`}
        >
          <input onFocus={() => setActive(field)} required />
          <label>
            {field === "name"
              ? "Your Name"
              : field === "email"
              ? "Email Address"
              : "Phone Number"}
          </label>
          <span className={styles.lineInput}></span>
        </div>
      ))}

      {/* SERVICES */}
      <div className={styles.services}>
        <h4>Select Services</h4>

        <div className={styles.serviceGrid}>
          {[
            "Website Design",
            "Custom Software",
            "App Development",
            "SEO",
            "Google Ads",
            "Meta Ads",
            "Product Shoot",
          ].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleService(s)}
              className={
                selected.includes(s)
                  ? styles.activeService
                  : ""
              }
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* MESSAGE */}
      <div className={styles.inputWrap}>
        <textarea required></textarea>
        <label>Project Details</label>
        <span className={styles.lineInput}></span>
      </div>

      {/* BUTTON */}
      <button className={styles.submit}>
        <span className={styles.top}>Send Message</span>
        
      </button>

    </div>

  </div>
</section>
    </>
  );
}