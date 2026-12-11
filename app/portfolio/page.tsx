"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./portfolio.module.css";

const filters = ["All", "Business", "Retail", "Health", "Education", "Interior"];

const projects = [
  {
    title: "El Bharat Law LLP",
    category: "Law Firm",
    group: "Business",
    image: "/portfolio/elbharat.jpg",
    url: "https://elbharatlawllp.com/",
  },
  {
    title: "Aditya Mishra",
    category: "Lawyer",
    group: "Business",
    image: "/portfolio/aditya.png",
    url: "https://advocateadityamishra.com/",
  },
  {
    title: "Creative Shift",
    category: "Marketing Agency",
    group: "Business",
    image: "/portfolio/creativeshift.png",
    url: "https://creativeshift.in/",
  },
  {
    title: "Elegant Jewellery",
    category: "Jewellery",
    group: "Retail",
    image: "/portfolio/elegent.png",
    url: "https://elegantfinejewellery.com/",
  },
  {
    title: "Efab Nation",
    category: "Fashion",
    group: "Retail",
    image: "/portfolio/efab.png",
    url: "https://efabnation.com/",
  },
  {
    title: "Fetal Club",
    category: "Healthcare",
    group: "Health",
    image: "/portfolio/doctor.png",
    url: "https://fetalclub.com/",
  },
  {
    title: "Crest Fitness",
    category: "Fitness",
    group: "Health",
    image: "/portfolio/crestfitness.png",
    url: "https://crestfitness.co.in/",
  },
  {
    title: "Logan College",
    category: "Education",
    group: "Education",
    image: "/portfolio/college.png",
    url: "https://logancollege.ca/",
  },
  {
    title: "Amusing Design Studio",
    category: "Interior Design",
    group: "Interior",
    image: "/portfolio/amusing.png",
    url: "https://www.amusinginterior.com/",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.group === active);

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.glow} />
        <div className={styles.container}>
          <span className={styles.pill}>
            <i className={styles.dot} /> Our Portfolio
          </span>

          <h1 className={styles.heading}>
            Work That Speaks <br />
            <span>Louder Than Words.</span>
          </h1>

          <p className={styles.subtext}>
            A selection of websites we designed and built for brands across
            industries, each made to look sharp and convert better.
          </p>

          <div className={styles.stats}>
            <div>
              <strong>{projects.length}+</strong>
              <span>Projects Live</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Platforms</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Custom Designed</span>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className={styles.work}>
        <div className={styles.container}>
          <div className={styles.filters}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`${styles.filter} ${
                  active === f ? styles.filterActive : ""
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {visible.map((item, i) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className={styles.browser}>
                  <div className={styles.bar}>
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className={styles.shot}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      className={styles.image}
                    />
                  </div>
                </div>

                <div className={styles.info}>
                  <div>
                    <p className={styles.category}>{item.category}</p>
                    <h3>{item.title}</h3>
                  </div>
                  <span className={styles.arrow}>↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaWrap}>
        <div className={styles.cta}>
          <h2>
            Your Brand Could Be <span>Next.</span>
          </h2>
          <p>Let&apos;s build a website that makes your business stand out.</p>
          <Link href="/contact" className={styles.ctaBtn}>
            Start Your Project ↗
          </Link>
        </div>
      </section>
    </main>
  );
}