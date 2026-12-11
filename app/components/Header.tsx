"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./header.module.css";

const services = [
  {
  title: "Shopify Websites",
  description: "High-converting online stores.",
  href: "/shopify-websites",
},
  {
    title: "WordPress Websites",
    description: "Fast sites you can manage yourself.",
    href: "/wordpress",
  },
  {
    title: "Code Websites",
    description: "Custom-coded websites and web apps.",
    href: "/code-websites",
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const closeServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 160);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      {/* ========== BAR ========== */}
      <div className={styles.pill}>
        {/* LOGO */}
        <Link href="/" className={styles.logo} aria-label="Levicon" onClick={closeMobile}>
          <Image
            src="/images/levicon-logo.png"
            alt="Levicon"
            width={212}
            height={50}
            priority
            className={styles.logoImage}
          />
        </Link>

        {/* DESKTOP NAV */}
        <nav className={styles.nav} aria-label="Primary Navigation">
          <Link href="/" className={styles.navLink}>
            Home
          </Link>

          <Link href="/portfolio" className={styles.navLink}>
            Work
          </Link>

          {/* SERVICES DROPDOWN */}
          <div
            className={styles.dropWrap}
            onMouseEnter={openServices}
            onMouseLeave={closeServices}
          >
            <button
              type="button"
              className={`${styles.navLink} ${styles.navButton} ${
                servicesOpen ? styles.navActive : ""
              }`}
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={openServices}
            >
              Services
              <svg
                className={`${styles.chevron} ${servicesOpen ? styles.chevronOpen : ""}`}
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M3 4.5L6 7.5L9 4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className={`${styles.drop} ${servicesOpen ? styles.dropOpen : ""}`}>
              <div className={styles.dropBox}>
                {services.map((s, i) => (
                  <Link
                    key={s.title}
                    href={s.href}
                    className={styles.dropItem}
                    onClick={() => setServicesOpen(false)}
                  >
                    <span className={styles.dropNo}>0{i + 1}</span>

                    <span className={styles.dropText}>
                      <strong>{s.title}</strong>
                      <small>{s.description}</small>
                    </span>

                    <span className={styles.dropArrow}>→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/about" className={styles.navLink}>
            About
          </Link>
        </nav>

        {/* RIGHT SIDE */}
        <div className={styles.actions}>
          <Link href="/contact" className={styles.cta}>
            Start Project
          </Link>

          <button
            className={`${styles.menuToggle} ${mobileOpen ? styles.menuToggleOpen : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            type="button"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* ========== MOBILE MENU ========== */}
      <div className={`${styles.mobilePanel} ${mobileOpen ? styles.mobilePanelOpen : ""}`}>
        <nav className={styles.mobileNav}>
          <Link href="/" onClick={closeMobile}>
            Home
          </Link>

          <Link href="/portfolio" onClick={closeMobile}>
            Work
          </Link>

          <button
            className={styles.mobileServicesToggle}
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            type="button"
          >
            <span>Services</span>
            <svg
              className={`${styles.mobileChevron} ${
                mobileServicesOpen ? styles.mobileChevronOpen : ""
              }`}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div
            className={`${styles.mobileServicesList} ${
              mobileServicesOpen ? styles.mobileServicesListOpen : ""
            }`}
          >
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className={styles.mobileServiceItem}
                onClick={closeMobile}
              >
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.description}</p>
                </div>
                <span className={styles.serviceArrow}>→</span>
              </Link>
            ))}
          </div>

          <Link href="/about" onClick={closeMobile}>
            About
          </Link>

          <Link href="/contact" className={styles.mobileCta} onClick={closeMobile}>
            Start Project
          </Link>
        </nav>
      </div>
    </header>
  );
}