"use client";

import { useState } from "react";
import styles from "./MarketsServed.module.css";

const markets = [
  {
    flag: "🇦🇪",
    country: "UAE",
    city: "Dubai",
    code: "AED",
    points: [
      "Arabic and English layouts, including right-to-left design",
      "AED pricing with VAT set up correctly",
      "Cash on delivery and local payment gateway options",
    ],
  },
  {
    flag: "🇬🇧",
    country: "United Kingdom",
    city: "London",
    code: "GBP",
    points: [
      "GBP pricing with VAT-inclusive display",
      "Delivery and returns pages built the way UK shoppers expect",
      "Cookie consent and policy pages for UK GDPR",
    ],
  },
  {
    flag: "🇨🇦",
    country: "Canada",
    city: "Toronto",
    code: "CAD",
    points: [
      "CAD pricing with GST, HST and PST tax settings",
      "English and French store content when you need it",
      "Shipping rules for domestic and cross-border orders",
    ],
  },
  {
    flag: "🇺🇸",
    country: "United States",
    city: "New York",
    code: "USD",
    points: [
      "USD pricing with state sales tax configured",
      "Express checkout such as Shop Pay and Apple Pay where available",
      "Fast mobile pages, because US shoppers don't wait",
    ],
  },
  {
    flag: "🇹🇷",
    country: "Turkey",
    city: "Istanbul",
    code: "TRY",
    points: [
      "Turkish content with TRY pricing",
      "Local payment gateway setup based on what is available to you",
      "Shipping and customs information for cross-border orders",
    ],
  },
];

export default function MarketsServed() {
  const [active, setActive] = useState(0);
  const m = markets[active];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <span className={styles.pill}>
          <i className={styles.dot} /> Global stores
        </span>

        <h2 className={styles.heading}>
          Built for every market <span>you sell in.</span>
        </h2>

        <p className={styles.intro}>
          A store that works in Dubai needs different things from one that
          sells in London or Toronto. We set up currency, tax, language and
          checkout for each market from day one.
        </p>

        <div className={styles.layout}>
          {/* LIST */}
          <div className={styles.list} role="tablist" aria-label="Markets">
            {markets.map((item, i) => (
              <button
                key={item.country}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`${styles.tab} ${i === active ? styles.tabOn : ""}`}
              >
                <span className={styles.tabFlag}>{item.flag}</span>
                <span className={styles.tabText}>
                  <strong>{item.country}</strong>
                  <small>{item.city}</small>
                </span>
                <span className={styles.tabCode}>{item.code}</span>
              </button>
            ))}
          </div>

          {/* PANEL */}
          <div key={m.country} className={styles.panel} role="tabpanel">
            <div className={styles.panelTop}>
              <span className={styles.bigFlag}>{m.flag}</span>
              <div>
                <p className={styles.panelLabel}>Selling in</p>
                <h3>
                  {m.city}, {m.country}
                </h3>
              </div>
              <span className={styles.codeChip}>{m.code}</span>
            </div>

            <ul className={styles.points}>
              {m.points.map((p) => (
                <li key={p}>
                  <span className={styles.tick}>✓</span>
                  {p}
                </li>
              ))}
            </ul>

            <p className={styles.note}>
              Payment methods vary by country and business type. We confirm what
              is available for you before the build starts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}