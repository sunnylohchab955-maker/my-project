"use client";

import styles from "./footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* LEFT - BRAND */}
        <div className={styles.brand}>
          <h2>
            Levion <span>Studio</span>
          </h2>

          <p>
            We craft high-performance digital experiences —
            designed to scale your business and elevate your brand.
          </p>

          <div className={styles.socials}>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
          </div>
        </div>

        {/* NAV */}
        <div className={styles.col}>
          <h4>Company</h4>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/portfolio">Work</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>

        {/* SERVICES */}
        <div className={styles.col}>
          <h4>Services</h4>
          <Link href="#">Website Design</Link>
          <Link href="#">Custom Software</Link>
          <Link href="#">App Development</Link>
          <Link href="#">SEO</Link>
          <Link href="#">Google Ads</Link>
          <Link href="#">Meta Ads</Link>
          <Link href="#">Product Shoot</Link>
        </div>

        {/* CTA BLOCK */}
        <div className={styles.ctaBox}>
          <h3>Have a project in mind?</h3>
          <p>Let’s build something powerful together.</p>

          <a href="mailto:hello@levionstudio.com">
            hello@levionstudio.com
          </a>

          <button>Start a Project</button>
        </div>

      </div>

      {/* BOTTOM */}
      <div className={styles.bottom}>
        <p>© 2026 Levion Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}