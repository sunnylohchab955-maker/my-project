"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./FAQ.module.css";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------
   EDIT THE QUESTIONS HERE. Make sure every answer matches how you
   really work before you publish.
------------------------------------------------------------------- */
const FAQS = [
  {
    q: "Which platform should I choose: Shopify, WordPress or custom code?",
    a: "If you want to sell products online, Shopify is usually the best fit. If you want a business or content website that your team can edit easily, WordPress works well. If you need something fully custom, like a web app or a very specific design and speed, we build it in code. Not sure? Tell us about your business and we will suggest one.",
  },
  {
    q: "How much does a website cost?",
    a: "It depends on the platform, the number of pages and the features you need. After a short call to understand your project, we send a clear quote, so you know the price before we start.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A small website takes less time than a large store or a custom web app. Once we know your pages and features, we give you a written timeline before work begins.",
  },
  {
    q: "Will I own my website?",
    a: "Yes. The website, your content and your accounts belong to you. You are never locked in.",
  },
  {
    q: "Will my website work well on mobile?",
    a: "Yes. Every page is designed and tested on phones, tablets and desktops, because most visitors will see your site on a phone first.",
  },
  {
    q: "Can I update the website myself after it is live?",
    a: "On Shopify and WordPress, yes. We build them so you can change text, images, products and pages without a developer. For custom-coded websites, we can set up a simple way to edit content, or handle updates for you.",
  },
  {
    q: "How do we get started?",
    a: "Send us a message on WhatsApp or fill in the contact form. Tell us about your business and what you need, and we will reply to arrange a call.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={styles.sec} id="faq">
      <div className={styles.inner}>
        {/* LEFT */}
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <span className={styles.pill}>
            <i /> FAQ
          </span>

          <h2 className={styles.h2}>
            Questions before <span>you start.</span>
          </h2>

          <p className={styles.sub}>
            The things people ask us most before they build a website. Can&apos;t find your
            question? Message us directly.
          </p>

          <a
            className={styles.wa}
            href="https://wa.me/919654453575?text=Hi%20Levicon%2C%20I%20have%20a%20question%20about%20a%20website."
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 20l1.2-4.2A8 8 0 1 1 8.4 18.9L4 20Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M9 9.5c.4 2.6 2.6 4.8 5.5 5.5l1.2-1.3-2-1-.9.6c-.8-.4-1.6-1.2-2-2l.6-.9-1-2L9 9.5Z"
                fill="currentColor"
              />
            </svg>
            Ask on WhatsApp
          </a>
        </motion.div>

        {/* RIGHT */}
        <div className={styles.list}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
              >
                <button
                  type="button"
                  className={styles.q}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{f.q}</span>
                  <span className={styles.icon} aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className={styles.aWrap}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p className={styles.a}>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}