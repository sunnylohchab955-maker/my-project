import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Leviconx | Website Design Studio",
  description:
    "Leviconx is a team of designers and developers building Shopify, WordPress and custom-coded websites for ambitious brands. Founded in 2025 by Sunny Lohchab.",
};

const stats = [
  { value: "45", label: "Projects delivered" },
  { value: "2025", label: "Year founded" },
  { value: "5", label: "Countries served" },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      {/* 1. Centered intro */}
      <section className={styles.hero}>
        <Reveal>
          <span className={styles.pill}>
            <i /> About us
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className={styles.title}>
            Great brands deserve websites that <span>sell.</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className={styles.sub}>
            Leviconx is a website design studio. We design and build Shopify,
            WordPress and custom-coded websites that look premium, load fast
            and turn visitors into customers.
          </p>
        </Reveal>
      </section>

      {/* 2. Founder */}
      <section className={styles.founder}>
        <Reveal className={styles.photoCol}>
          <div className={styles.photoWrap}>
            <div className={styles.frame} />
            <div className={styles.photo}>
              {/* Save your photo as /public/about/sunny.jpg (portrait, about 1000x1250) */}
              <Image
                src="/about/sunny.jpg"
                alt="Sunny Lohchab, founder of Leviconx"
                fill
                sizes="(max-width: 900px) 90vw, 480px"
                className={styles.img}
                priority
              />
            </div>
            <div className={styles.float}>
              <i />
              <div>
                <strong>Founded 2025</strong>
                <span>Leviconx studio</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className={styles.story}>
          <Reveal>
            <p className={styles.label}>The founder</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className={styles.name}>
              Hi, I&rsquo;m <span>Sunny.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className={styles.tagline}>
              Founder of Leviconx. Design with taste, code with care.
            </p>
          </Reveal>
          <Reveal delay={240}>
            {/* EDIT these paragraphs with your own story */}
            <p className={styles.p}>
              I started Leviconx in 2025 with one simple belief: a website
              should do more than look good. It should feel like the brand,
              load fast and make buying easy.
            </p>
            <p className={styles.p}>
              Today we are a team of designers and developers working with
              brands in the UAE, UK, Canada, USA and Turkey. Every project gets
              the same care, whether it is a Shopify store, a WordPress site or
              a fully custom build.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className={styles.stats}>
              {stats.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className={styles.sign}>
              <strong>Sunny Lohchab</strong>
              <span>Founder, Leviconx</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CTA */}
      <Reveal className={styles.ctaWrap}>
        <section className={styles.cta}>
          <h2>
            Let&rsquo;s build something <span>great.</span>
          </h2>
          <p>Tell us about your brand and we&rsquo;ll send you a free plan.</p>
          <Link href="/contact" className={styles.btn}>
            Start your project <span aria-hidden>↗</span>
          </Link>
        </section>
      </Reveal>
    </main>
  );
}