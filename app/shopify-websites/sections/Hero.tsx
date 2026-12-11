"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

// Set the real domain for each store (shown in the browser bar)
const stores = [
  { name: "ELAncia", domain: "elancia.in", category: "Fashion", image: "/portfolio/ELAncia.png" },
  { name: "Auto Krome", domain: "autokrome.com", category: "Car Accessories", image: "/portfolio/autokrome.png" },
  { name: "Calvy", domain: "calvy.com", category: "Kitchen Ware", image: "/portfolio/calvy.png" },
];

const DURATION = 4500;

export default function Hero() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setTick((n) => n + 1), DURATION);
    return () => clearTimeout(t);
  }, [tick]);

  const active = tick % stores.length;

  return (
    <section className={styles.hero}>
      <div className={styles.glow} />

      <div className={styles.inner}>
        {/* LEFT */}
        <div className={styles.content}>
          <span className={`${styles.pill} ${styles.rv}`} style={{ ["--d" as string]: "0.05s" }}>
            <i className={styles.dot} /> Shopify Websites
          </span>

          <h1 className={styles.heading}>
            <span className={styles.line}>
              <span style={{ ["--d" as string]: "0.2s" }}>Shopify stores that</span>
            </span>
            <span className={styles.line}>
              <span style={{ ["--d" as string]: "0.35s" }}>look premium and</span>
            </span>
            <span className={styles.line}>
              <span className={styles.orange} style={{ ["--d" as string]: "0.5s" }}>
                sell worldwide.
              </span>
            </span>
          </h1>

          <p className={`${styles.subtext} ${styles.rv}`} style={{ ["--d" as string]: "0.7s" }}>
            We design and build custom Shopify stores for brands in the UAE, UK,
            Canada, USA and Turkey, with local currencies, fast pages and a
            checkout customers trust.
          </p>

          <div className={`${styles.actions} ${styles.rv}`} style={{ ["--d" as string]: "0.85s" }}>
            <Link href="/contact" className={styles.primary}>
              Get My Free Store Plan <span>↗</span>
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
              <div className={styles.url}>{stores[active].domain}</div>
            </div>

            <div className={styles.shot}>
              {stores.map((s, i) => (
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
              <strong>{stores[active].name}</strong>
              <small>{stores[active].category} · Built by Levicon</small>
            </div>

            <div className={styles.segs}>
              {stores.map((s, i) => (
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