"use client";

import styles from "./portfolio.module.css";
import Image from "next/image";

const projects = [
 {
  title: "El Bharat Law LLP",
  category: "Law Firm",
  image: "/portfolio/elbharat.jpg",
  url: "https://elbharatlawllp.com/",
},

{
  title: "Aditya Mishra",
  category: "Lawyer",
  image: "/portfolio/aditya.png",
  url: "https://advocateadityamishra.com/",
},
{
  title: "Creative Shift",
  category: "Marketing Agency",
  image: "/portfolio/creativeshift.png",
  url: "https://creativeshift.in/",
},
{
  title: "Elegant Jewellery",
  category: "Jewellery",
  image: "/portfolio/elegent.png", // FIXED
  url: "https://elegantfinejewellery.com/",
},
{
  title: "Logan College",
  category: "Education",
  image: "/portfolio/college.png", // FIXED
  url: "https://logancollege.ca/",
},
{
  title: "Efab Nation",
  category: "Fashion",
  image: "/portfolio/efab.png", // FIXED
  url: "https://efabnation.com/",
},
{
  title: "Amusing Design Studio",
  category: "Interior",
  image: "/portfolio/amusing.png", // FIXED
  url: "https://www.amusinginterior.com/",
},
  {
    title: "Fetal Club",
    category: "Healthcare",
    image: "/portfolio/doctor.png",
    url: "https://fetalclub.com/",
  },


    {
    title: "Crest Fitness",
    category: "Fitness",
    image: "/portfolio/crestfitness.png",
    url: "https://crestfitness.co.in/",
  },
];

export default function Portfolio() {
  return (
    <>
<section className={styles.hero}>
  <div className={styles.bg}></div>

  <div className={styles.container}>
    <span className={styles.label}>SELECTED WORK</span>

    <h1 className={styles.heading}>
      We Don’t Just Build <br />
      Projects. <span>We Build Impact.</span>
    </h1>

    <p className={styles.subtext}>
      Every project is crafted with strategy, design, and performance —
      built not just to look good, but to drive real growth.
    </p>

    <div className={styles.scroll}>
      <span>Scroll</span>
      <div className={styles.line}></div>
    </div>
  </div>
</section>

      {/* WORK SECTION */}
      <section className={styles.workSection}>
        <div className={styles.workHeader}>
          <h2>Selected Work</h2>
          <p>Crafted with precision. Built for performance.</p>
        </div>

        <div className={styles.grid}>
          {projects.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              
              <div className={styles.imageWrap}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.image}
                />
              </div>

              <div className={styles.overlay}></div>

              <div className={styles.cardContent}>
                <p className={styles.category}>{item.category}</p>
                <h3>{item.title}</h3>

                <div className={styles.link}>
                  <span>View Project</span>
                  <span className={styles.arrow}>↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}