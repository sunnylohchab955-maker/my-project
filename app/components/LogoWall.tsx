import styles from "./LogoWall.module.css";

type Logo = { name: string; src?: string };

/* ------------------------------------------------------------------
   ADD YOUR CLIENT LOGOS HERE.
   - Put the logo files in:  public/images/logos/
   - If a logo has no image yet, leave src empty and the brand name
     shows as text instead.
   Example with an image:
   { name: "Brand Name", src: "/images/logos/Clients-logo-1.png" },
------------------------------------------------------------------- */
const LOGOS: Logo[] = [
  { name: "Elancia", src: "/images/logos/Clients-logo-1.png" },
  { name: "Logan College", src: "/images/logos/Clients-logo-2.png" },
  { name: "Logan College", src: "/images/logos/Clients-logo-3.png" },
  { name: "Logan College", src: "/images/logos/Clients-logo-4.png" },
  { name: "Logan College", src: "/images/logos/Clients-logo-5.png" },
  { name: "Logan College", src: "/images/logos/Clients-logo-6.png" },
];

/* repeat the list so every row is long enough to loop smoothly */
function fill(list: Logo[], offset: number): Logo[] {
  const count = Math.max(8, list.length);
  return Array.from({ length: count }, (_, i) => list[(i + offset) % list.length]);
}

function Card({ logo }: { logo: Logo }) {
  return (
    <div className={styles.card}>
      {logo.src ? (
        <img src={logo.src} alt={logo.name} loading="lazy" />
      ) : (
        <span className={styles.word}>{logo.name}</span>
      )}
    </div>
  );
}

function Row({ offset, reverse, speed }: { offset: number; reverse?: boolean; speed: number }) {
  const items = fill(LOGOS, offset);

  return (
    <div className={styles.row}>
      <div
        className={`${styles.track} ${reverse ? styles.reverse : ""}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {[0, 1].map((k) => (
          <div className={styles.set} key={k} aria-hidden={k === 1}>
            {items.map((logo, i) => (
              <Card logo={logo} key={`${k}-${i}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LogoWall() {
  return (
    <section className={styles.wall}>
      <p className={styles.label}>Brands we&apos;ve built websites for</p>

      <div className={styles.rows}>
        <Row offset={0} speed={42} />
        <Row offset={1} speed={52} reverse />
        <Row offset={2} speed={46} />
      </div>
    </section>
  );
}