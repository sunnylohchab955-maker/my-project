"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./footer.module.css";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const WHATSAPP =
  "https://wa.me/919654453575?text=Hi%20Levicon%2C%20I%20want%20to%20build%20a%20website.";
const EMAIL = "leviconx@gmail.com";
const INSTAGRAM = "https://www.instagram.com/leviconx/";
const FACEBOOK = "https://www.facebook.com/people/LeviconX/61592074585000/";

const COMPANY = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Website Terms", href: "/terms" },
  { label: "Privacy Policey", href: "/privacy" },
];

const SERVICES = [
  { label: "Shopify Websites", href: "/services#shopify" },
  { label: "WordPress Websites", href: "/services#wordpress" },
  { label: "Code Websites", href: "/services#code" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} />

      <div className={styles.inner}>
        {/* ---------- CALL TO ACTION ---------- */}
        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <h2 className={styles.ctaTitle}>
            Have a website in mind? <span>Let&apos;s build it.</span>
          </h2>

          <div className={styles.ctaBtns}>
            <a
              className={styles.btnOrange}
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 20l1.2-4.2A8 8 0 1 1 8.4 18.9L4 20Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 9.5c.4 2.6 2.6 4.8 5.5 5.5l1.2-1.3-2-1-.9.6c-.8-.4-1.6-1.2-2-2l.6-.9-1-2L9 9.5Z"
                  fill="currentColor"
                />
              </svg>
              WhatsApp
            </a>

            <a className={styles.btnLine} href={`mailto:${EMAIL}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2" />
                <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Email us
            </a>
          </div>
        </motion.div>

        {/* ---------- COLUMNS ---------- */}
        <div className={styles.cols}>
          <div className={styles.brand}>
            <Link href="/" aria-label="Levicon">
              <img
                src="/images/levicon-logo-white.png"
                alt="Levicon"
                className={styles.logo}
              />
            </Link>

            <p>Premium Shopify, WordPress and custom-coded websites for ambitious brands.</p>

            <div className={styles.social}>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Levicon on Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5.5" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
                </svg>
              </a>

              <a
                href={FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Levicon on Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 21v-7.5h2.6l.5-3.2h-3.1V8.2c0-.9.3-1.6 1.7-1.6h1.5V3.8c-.3 0-1.2-.1-2.2-.1-2.3 0-3.8 1.4-3.8 3.9v2.7H8v3.2h2.7V21h2.8Z" />
                </svg>
              </a>
            </div>
          </div>

          <nav className={styles.col} aria-label="Company">
            <h4>Company</h4>
            {COMPANY.map((l) => (
              <Link key={l.label} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>

          <nav className={styles.col} aria-label="Services">
            <h4>Services</h4>
            {SERVICES.map((l) => (
              <Link key={l.label} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className={styles.col}>
            <h4>Contact</h4>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              +91 96544 53575
            </a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span className={styles.place}>Delhi, India</span>
          </div>
        </div>

        {/* ---------- BOTTOM BAR ---------- */}
        <div className={styles.bottom}>
          <span>© 2026 Levicon. All rights reserved.</span>

          <button
            type="button"
            className={styles.top}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 19V5M12 5l-6 6M12 5l6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}