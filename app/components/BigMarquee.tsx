import styles from "./BigMarquee.module.css";

const words = [
  "Shopify Websites",
  "WordPress Websites",
  "Code Websites",
  "Premium Design",
  "Made to Convert",
];

function Sep() {
  return (
    <svg className={styles.sep} viewBox="0 0 60 36" aria-hidden="true">
      <path
        d="M16 4 H54 L44 32 H6 Z"
        fill="#ff5a1f"
        stroke="#ff5a1f"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Row({ outline = false, reverse = false }: { outline?: boolean; reverse?: boolean }) {
  return (
    <div className={styles.row}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {[0, 1].map((k) => (
          <div className={styles.set} key={k} aria-hidden={k === 1}>
            {words.map((w) => (
              <span className={`${styles.item} ${outline ? styles.outline : ""}`} key={`${k}-${w}`}>
                {w}
                <Sep />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BigMarquee() {
  return (
    <section className={styles.marquee}>
      <Row />
      <Row outline reverse />
    </section>
  );
}