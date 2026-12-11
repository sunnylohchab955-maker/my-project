"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./WPHero.module.css";

// Set the real domain for each website (shown in the browser bar)
const sites = [
  { name: "Psifos", domain: "psifoslabs.com", category: "Business Website", image: "/portfolio/psifos.png" },
  { name: "Sarvaami", domain: "sarvaamiagro.com", category: "Agro Exports", image: "/portfolio/sarrwami.png" },
  { name: "Logan College", domain: "logancollege.ca", category: "Education", image: "/portfolio/college.png" },
];

const DURATION = 4500;

export default function WPHero() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setTick((n) => n + 1), DURATION);
    return () => clearTimeout(t);
  }, [tick]);

  const active = tick % sites.length;

  return (
    <section className={styles.hero}>
      <div className={styles.glow} />

      <div className={styles.inner}>
        {/* LEFT */}
        <div className={styles.content}>
          <span className={`${styles.pill} ${styles.rv}`} style={{ ["--d" as string]: "0.05s" }}>
            <i className={styles.dot} /> WordPress Websites
          </span>

          <h1 className={styles.heading}>
            <span className={styles.line}>
              <span style={{ ["--d" as string]: "0.2s" }}>WordPress sites that</span>
            </span>
            <span className={styles.line}>
              <span style={{ ["--d" as string]: "0.35s" }}>look custom and</span>
            </span>
            <span className={styles.line}>
              <span className={styles.orange} style={{ ["--d" as string]: "0.5s" }}>
                you can manage.
              </span>
            </span>
          </h1>

          <p className={`${styles.subtext} ${styles.rv}`} style={{ ["--d" as string]: "0.7s" }}>
            We design and build custom WordPress websites for brands in the UAE,
            UK, Canada, USA and Turkey, with clean layouts, fast pages and a
            dashboard your team can edit.
          </p>

          <div className={`${styles.actions} ${styles.rv}`} style={{ ["--d" as string]: "0.85s" }}>
            <Link href="/contact" className={styles.primary}>
              Get My Free Website Plan <span>↗</span>
            </Link>
            <Link href="/portfolio" className={styles.secondary}>
              See our work
            </Link>
          </div>

          <p className={`${styles.markets} ${styles.rv}`} style={{ ["--d" as string]: "1s" }}>
            Serving brands in <b>Dubai</b> · <b>London</b> · <b>Toronto</b> ·{" "}
            <b>New York</b> · <b>Istanbul</b> · <b>India</b>
          </p>
        </div>

        {/* RIGHT */}
        <div className={styles.stage}>
          <div className={styles.frame}>
            <div className={styles.bar}>
              <span /><span /><span />
              <div className={styles.url}>{sites[active].domain}</div>
            </div>

            <div className={styles.shot}>
              {sites.map((s, i) => (
                <Image
                  key={s.name}
                  src={s.image}
                  alt={s.name}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1000px) 100vw, 580px"
                  className={`${styles.img} ${i === active ? styles.imgOn : ""}`}
                />
              ))}
            </div>
          </div>

          <div className={styles.caption}>
            <div key={`c-${active}`} className={styles.capText}>
              <strong>{sites[active].name}</strong>
              <small>{sites[active].category} · Built by Levicon</small>
            </div>

            <div className={styles.segs}>
              {sites.map((s, i) => (
                <button
                  key={s.name}
                  aria-label={`Show ${s.name}`}
                  onClick={() => setTick(i)}
                  className={styles.seg}
                >
                  <span className={styles.track}>
                    {i < active && <span className={styles.fillDone} />}
                    {i === active && <span key={tick} className={styles.fillRun} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}