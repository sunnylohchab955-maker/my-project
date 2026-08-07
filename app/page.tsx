"use client";

import Header from "./components/Header";
import { motion } from "framer-motion";
import styles from "./page.module.css";
import { useEffect, useRef } from "react";



export default function Home() {

  const heroSliderRef = useRef<HTMLDivElement>(null);
  const x = useRef(0);
const direction = useRef(1);
const lastScroll = useRef(0);

  const scroll = (direction: "left" | "right") => {
    if (!heroSliderRef.current) return;

    heroSliderRef.current.scrollBy({
      left: direction === "left" ? -420 : 420,
      behavior: "smooth",
    });
  };

useEffect(() => {

  let frame: number;

  const animate = () => {

    if (!heroSliderRef.current) return;

    const speed = 2.2;

    x.current += direction.current * speed;

   const trackWidth =
  heroSliderRef.current.scrollWidth / 2;

if (x.current <= -trackWidth) {
  x.current = 0;
}

if (x.current >= 0) {
  x.current = -trackWidth;
}

    heroSliderRef.current.style.transform =
      `translateX(${x.current}px)`;

    frame = requestAnimationFrame(animate);

  };

  const handleScroll = () => {

    const current = window.scrollY;

    direction.current =
      current > lastScroll.current ? -1 : 1;

    lastScroll.current = current;

  };

  window.addEventListener("scroll", handleScroll);

  animate();

  return () => {

    cancelAnimationFrame(frame);

    window.removeEventListener(
      "scroll",
      handleScroll
    );

  };

}, []);

  return (


    <>
      <Header />

    <main className="hero">

  {/* Background */}
  <div className="heroGrid"></div>
  <div className="heroGlow heroGlowLeft"></div>
  <div className="heroGlow heroGlowRight"></div>

  <section className="heroContainer">

    {/* Badge */}
    <div className="heroBadge">
      <span className="badgeDot"></span>
      Premium Digital Agency • Since 2026
    </div>

    {/* Heading */}
    <h1 className="heroTitle">
  Websites That <span>Elevate   Brands.</span>

 Drive Real Growth.
</h1>
    {/* Description */}
    <p className="heroDescription">
      LeviconX designs and develops premium websites,
      high-performance web applications, AI solutions,
      and digital experiences that help ambitious
      businesses stand out and scale faster.
    </p>

    {/* Buttons */}
    <div className="heroButtons">

      <a href="/contact" className="btnPrimary">
        Start Your Project
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M7 17L17 7M17 7H9M17 7V15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      <a href="/portfolio" className="btnSecondary">
        View Portfolio
      </a>

    </div>

    {/* Portfolio Slider */}
<div className="heroSlider">

  <div
  ref={heroSliderRef}
  className="sliderTrack"
>

    <div className="slideCard">
      <img
        src="/images/part1.avif"
        alt="Project 1"
        className="slideImage"
      />
    </div>

    <div className="slideCard">
      <img
        src="/images/part2.avif"
        alt="Project 2"
        className="slideImage"
      />
    </div>

    <div className="slideCard">
      <img
        src="/images/part3.avif"
        alt="Project 3"
        className="slideImage"
      />
    </div>

    {/* Duplicate cards for seamless movement */}

    <div className="slideCard">
      <img
        src="/images/part1.avif"
        alt="Project 4"
        className="slideImage"
      />
    </div>

    <div className="slideCard">
      <img
        src="/images/part2.avif"
        alt="Project 5"
        className="slideImage"
      />
    </div>

    <div className="slideCard">
      <img
        src="/images/part3.avif"
        alt="Project 6"
        className="slideImage"
      />
    </div>

  </div>

</div>

   

    {/* Bottom Stats */}

    <div className="heroStats">

      <div className="statItem">

        <h3>120+</h3>

        <span>Projects Delivered</span>

      </div>

      <div className="statDivider"></div>

      <div className="statItem">

        <h3>40+</h3>

        <span>Happy Clients</span>

      </div>

      <div className="statDivider"></div>

      <div className="statItem">

        <h3>5★</h3>

        <span>Client Satisfaction</span>

      </div>

    </div>

  </section>

</main>
        {/* Services we offer   */}


      
    </>
  );
}