"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./header.module.css";
import Button from "./Button/button";

const featureCards = [
  {
    title: "Web Design",
    description: "Premium UI/UX experiences crafted to grow your business.",
    href: "/website-design",
  },
  {
    title: "Development",
    description: "Modern websites and web apps built for performance.",
    href: "/development",
  },
  {
    title: "Marketing",
    description: "SEO, Google Ads and growth strategies that convert.",
    href: "/marketing",
  },
];



const navLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Work",
    href: "/portfolio",
  },
  {
    label: "About",
    href: "/about",
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);

  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <header
      className={`${styles.header} ${
        scrolled ? styles.scrolled : ""
      }`}
    >
      <div className={styles.container}>
        {/* LOGO */}

        <Link
          href="/"
          className={styles.logo}
          aria-label="LeviconX"
        >
          <Image
            src="/new.png"
            alt="LeviconX"
            width={280}
            height={100}
            priority
            className={styles.logoImage}
          />
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav
          className={styles.nav}
          aria-label="Primary Navigation"
        >
          {navLinks.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
            >
              {item.label}
            </Link>
          ))}

          {/* SERVICES */}

          <div className={styles.megaParent}>
  <button className={styles.navButton}>
    Services

    <svg
      className={styles.chevron}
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

  <div className={styles.megaMenu}>
    {/* FEATURE CARDS */}

    <div className={styles.featureGrid}>
      {featureCards.map((card) => (
        <Link
          key={card.title}
          href={card.href}
          className={styles.featureCard}
        >
          <div className={styles.featureContent}>
            <span className={styles.featureLabel}>
              Featured
            </span>

            <h3>{card.title}</h3>

            <p>{card.description}</p>
          </div>

          <span className={styles.featureArrow}>
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M6 12H18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M13 7L18 12L13 17"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</span>
        </Link>
      ))}
    </div>

    {/* SERVICES */}

    
  </div>
</div>

<Link
  href="/about"
  className={styles.navLink}
>
  About
</Link>

</nav>

<div className={styles.actions}>
 

  <div className={styles.desktopCTA}>
  <Button href="/contact">
    Start Project
  </Button>
</div>

<button
  className={`${styles.menuToggle} ${
    mobileOpen ? styles.menuToggleOpen : ""
  }`}
  onClick={() => setMobileOpen(!mobileOpen)}
  aria-label="Menu"
>

  <span></span>
  <span></span>
  <span></span>

</button>

</div>


{/* ===========================
MOBILE MENU
=========================== */}

<div
  className={`${styles.mobilePanel} ${
    mobileOpen ? styles.mobilePanelOpen : ""
  }`}
>

  <nav className={styles.mobileNav}>

    <Link
      href="/"
      onClick={() => {
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }}
    >
      Home
    </Link>

    <Link
      href="/portfolio"
      onClick={() => {
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }}
    >
      Work
    </Link>

    {/* SERVICES */}

    <button
      className={styles.mobileServicesToggle}
      onClick={() =>
        setMobileServicesOpen(!mobileServicesOpen)
      }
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
    mobileServicesOpen
      ? styles.mobileServicesListOpen
      : ""
  }`}
>

  <Link
    href="/website-design"
    className={styles.mobileServiceItem}
    onClick={() => {
      setMobileOpen(false);
      setMobileServicesOpen(false);
    }}
  >
    <div>
      <h4>Website Design</h4>
      <p>Premium websites for modern businesses.</p>
    </div>

    <span className={styles.serviceArrow}>→</span>
  </Link>

  <Link
    href="/development"
    className={styles.mobileServiceItem}
    onClick={() => {
      setMobileOpen(false);
      setMobileServicesOpen(false);
    }}
  >
    <div>
      <h4>Development</h4>
      <p>High-performance websites & web apps.</p>
    </div>

    <span className={styles.serviceArrow}>→</span>
  </Link>

  <Link
    href="/marketing"
    className={styles.mobileServiceItem}
    onClick={() => {
      setMobileOpen(false);
      setMobileServicesOpen(false);
    }}
  >
    <div>
      <h4>Marketing</h4>
      <p>SEO, Google Ads & growth strategies.</p>
    </div>

    <span className={styles.serviceArrow}>→</span>
  </Link>

</div>

    <Link
      href="/about"
      onClick={() => {
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }}
    >
      About
    </Link>

    <div className={styles.mobileButton}>

      <Button href="/contact">
        Start Project
      </Button>

    </div>

     </nav>

  </div>



</div>


</header>

  );
}