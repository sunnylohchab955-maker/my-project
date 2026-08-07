"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./contact.module.css";

export default function FloatingContact() {


const faceRef = useRef<HTMLDivElement>(null);
const buttonRef = useRef<HTMLAnchorElement>(null);

useEffect(() => {
  const button = buttonRef.current;
  const face = faceRef.current;

  if (!button || !face) return;

  const MAX_DISTANCE = 220;
  const MAX_MOVE = 10;

  const handleMove = (e: MouseEvent) => {

    const rect = button.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    // Cursor is too far
    if (distance > MAX_DISTANCE) {
      face.style.transform = "translate(0px,0px)";
      return;
    }

    // Strength 0 → 1
    const strength = 1 - distance / MAX_DISTANCE;

    const moveX =
      (dx / MAX_DISTANCE) *
      MAX_MOVE *
      strength;

    const moveY =
      (dy / MAX_DISTANCE) *
      MAX_MOVE *
      strength;

    face.style.transform =
      `translate(${moveX}px, ${moveY}px)`;

  };

  window.addEventListener("mousemove", handleMove);

  return () => {
    window.removeEventListener("mousemove", handleMove);
  };

}, []);

  return (
    <Link
  href="/contact"
  ref={buttonRef}
  className={styles.button}
  aria-label="Contact LeviconX"
>
      <div
  ref={faceRef}
  className={styles.face}
>

        {/* LEFT EYE */}
        <div className={`${styles.eye} ${styles.leftEye}`}></div>

        {/* RIGHT EYE */}
        <div className={`${styles.eye} ${styles.rightEye}`}></div>

        {/* SMILE */}

        <svg
          className={styles.smile}
          viewBox="0 0 48 24"
          fill="none"
        >
          <path
            d="M8 7C12 17 36 17 40 7"
            stroke="white"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          <path
            d="M8 7L3 10"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <path
            d="M40 7L45 10"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

      </div>
    </Link>
  );
}