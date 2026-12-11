"use client";

import VStory from "./components/VStory";
import SmoothScroll from "./components/SmoothScroll";
import BigMarquee from "./components/BigMarquee";
import PlatformCards from "./components/PlatformCards";
import LogoWall from "./components/LogoWall";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <VStory />
      <PlatformCards />
      <LogoWall />
      <Process />
      <BigMarquee />
      <FAQ />



{/* =====================================
      CAPABILITIES MARQUEE
===================================== */}

<section className={styles.capabilitiesMarquee}>

  <div className={styles.marqueeTrack}>

    {/* SET 1 */}

    <div className={styles.marqueeItem}>
      <span>Web Design</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Shopify</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Custom Software</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>UI / UX</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>SEO</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Google Ads</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Meta Ads</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Branding</span>
      <i></i>
    </div>


    {/* DUPLICATE SET */}

    <div className={styles.marqueeItem}>
      <span>Web Design</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Shopify</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Custom Software</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>UI / UX</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>SEO</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Google Ads</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Meta Ads</span>
      <i></i>
    </div>

    <div className={styles.marqueeItem}>
      <span>Branding</span>
      <i></i>
    </div>

  </div>

</section>

    </>
  );
}

