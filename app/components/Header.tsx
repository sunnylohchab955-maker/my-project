
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./header.module.css";


const services = {
  Development: [
    {
      href: "/website",
      title: "Website design",
      desc: "Modern UI/UX websites",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <line x1="3" y1="8" x2="21" y2="8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      href: "/custom-software",
      title: "Custom software",
      desc: "Bespoke solutions",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M8 6l-4 6 4 6M16 6l4 6-4 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      href: "/app-development",
      title: "App development",
      desc: "iOS / Android apps",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="17" r="1" fill="currentColor" />
        </svg>
      ),
    },
  ],
  Marketing: [
    {
      href: "/seo",
      title: "SEO",
      desc: "Search optimization",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      href: "/google-ads",
      title: "Google ads",
      desc: "PPC campaigns",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 20l6-12 4 8 6-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      href: "/meta-ads",
      title: "Meta ads",
      desc: "Social advertising",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 14c2-6 6-6 8 0s6 6 8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
  ],
  Creative: [
    {
      href: "/product-shoot",
      title: "Product shoot",
      desc: "High-quality visuals",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="3" y="7" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
  ],
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Work" },
];

const trailingLinks = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function LogoMark() {
  return (
    <svg viewBox="0 0 40 40" className={styles.logoMark} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 20.4,13.6 A 9,9 0 1,1 20.4,26.4" />
        <path d="M 20.4,13.6 L 34,26.4" />
        <path d="M 20.4,26.4 L 34,13.6" />
      </g>
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} aria-label="LeviconX home">
  <Image
    src="/Logi-white.png"
    alt="LeviconX Logo"
    width={220}
    height={120}
    priority
    className={styles.logoImage}
  />
</Link>

        <nav className={styles.nav} aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}

          <div className={styles.megaParent}>
            <Link href="/services" className={styles.navLink}>
              Services
              <svg className={styles.chevron} viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <div className={styles.megaMenu}>
              <div className={styles.megaGrid}>
                {Object.entries(services).map(([category, items]) => (
                  <div key={category} className={styles.megaCol}>
                    <h4>{category}</h4>
                    {items.map((item) => (
                      <Link key={item.href} href={item.href} className={styles.megaItem}>
                        <span className={styles.megaIcon}>{item.icon}</span>
                        <span>
                          <h5>{item.title}</h5>
                          <p>{item.desc}</p>
                        </span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {trailingLinks.map((link) => (
            <Link key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/contact" className={styles.cta}>
            Let's talk
          </Link>

          <button
            className={`${styles.menuToggle} ${mobileOpen ? styles.menuToggleOpen : ""}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`${styles.mobilePanel} ${mobileOpen ? styles.mobilePanelOpen : ""}`}>
        <nav className={styles.mobileNav} aria-label="Mobile">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}

          <button
            className={styles.mobileServicesToggle}
            onClick={() => setMobileServicesOpen((v) => !v)}
            aria-expanded={mobileServicesOpen}
          >
            Services
            <svg
              className={`${styles.chevron} ${mobileServicesOpen ? styles.chevronOpen : ""}`}
              viewBox="0 0 12 12"
              fill="none"
            >
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {mobileServicesOpen && (
            <div className={styles.mobileServicesList}>
              {Object.values(services)
                .flat()
                .map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.title}
                  </Link>
                ))}
            </div>
          )}

          {trailingLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}

          <Link href="/contact" className={styles.mobileCta} onClick={() => setMobileOpen(false)}>
            Let's talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
