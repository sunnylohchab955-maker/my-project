"use client";

import styles from "./footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>

        {/* =====================================
            TOP
        ===================================== */}

        <div className={styles.footerTop}>

          {/* BRAND */}

          <div className={styles.footerBrand}>

            <Link
  href="/"
  className={styles.footerLogo}
>
  <img
    src="/logo-white.png"
    alt="LeviconX"
  />
</Link>

            <p>
              Digital experiences that perform.
              <br />
              Built for ambitious brands.
            </p>

            <a
              href="mailto:leviconx@gmail.com"
              className={styles.footerEmail}
            >
              leviconx@gmail.com
            </a>

          </div>

<div className={styles.footerColumn}>

  <span className={styles.footerHeading}>
    COMPANY
  </span>

  <Link href="/">
    Home
  </Link>

  <Link href="/portfolio">
    Portfolio
  </Link>

  <Link href="/about">
    About Us
  </Link>

  <Link href="/services">
    Services
  </Link>

  <Link href="/contact">
    Contact Us
  </Link>

</div>


{/* SERVICES */}

<div className={styles.footerColumn}>

  <span className={styles.footerHeading}>
    SERVICES
  </span>

  <Link href="/services/website-designing">
    Website Designing
  </Link>

  <Link href="/services/ui-ux-design">
    UI/UX Design
  </Link>

  <Link href="/services/custom-software-development">
    Custom Software Development
  </Link>

  <Link href="/services/branding-identity">
    Branding &amp; Identity
  </Link>

  <Link href="/services/seo">
    SEO
  </Link>

  <Link href="/services/google-ads">
    Google Ads
  </Link>

  <Link href="/services/meta-ads">
    Meta Ads
  </Link>

  <Link href="/services/product-photography">
    Product Photography
  </Link>

</div>

          {/* CTA */}

         {/* CTA */}

<div className={styles.footerCTA}>

  <span className={styles.footerHeading}>
    LET&apos;S TALK
  </span>

  <h3>
    Have a project
    <br />
    in mind?
  </h3>

  <Link
    href="/contact"
    className={styles.footerButton}
  >
    Start a Project
    <span>↗</span>
  </Link>

</div>

        </div>


        {/* =====================================
            BOTTOM
        ===================================== */}

        <div className={styles.footerBottom}>

          <p>
            © 2026 LeviconX. All rights reserved.
          </p>

          <div className={styles.footerLegal}>

            <Link href="/privacy">
              Privacy
            </Link>

            <span>•</span>

            <Link href="/terms">
              Terms
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
}