"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import styles from "./contact.module.css";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const WHATSAPP =
  "https://wa.me/919654453575?text=Hi%20Levicon%2C%20I%20want%20to%20build%20a%20website.";
const EMAIL = "leviconx@gmail.com";
const INSTAGRAM = "https://www.instagram.com/leviconx/";
const FACEBOOK = "https://www.facebook.com/people/LeviconX/61592074585000/";

const SERVICES = ["Shopify Website", "WordPress Website", "Code Website", "Not sure yet"];
const BUDGETS = ["Under ₹15K", "₹15K - ₹40K", "₹40K - ₹1L", "₹1L+", "Not sure yet"];

type Form = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  trap: string;
};

type Errors = Partial<Record<"name" | "email" | "phone" | "service", string>>;

const EMPTY: Form = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  trap: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const saved = useRef(false);

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const next: Errors = {};

    if (!form.name.trim()) next.name = "Please enter your name.";

    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email.";

    const digits = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    else if (digits.length < 10 || digits.length > 13)
      next.phone = "Please enter a valid phone number.";

    if (!form.service) next.service = "Please choose what you need.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;

    // hidden field only bots fill in
    if (form.trap) {
      setStatus("sent");
      return;
    }

    if (!validate()) return;

    setStatus("sending");

    try {
      // 1) save the enquiry (only once, even if the person retries)
      if (!saved.current) {
        const { error } = await supabase.from("bookings").insert([
          {
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            company: form.company.trim(),
            service: form.service,
            budget: form.budget || "Not specified",
            message: form.message.trim(),
            booking_date: null,
            booking_time: null,
            status: "Pending",
          },
        ]);

        if (error) console.error("Supabase:", error.message);
        else saved.current = true;
      }

      // 2) send the email (this is what actually reaches you)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          service: form.service,
          budget: form.budget || "Not specified",
          message: form.message.trim(),
          selectedDate: "No call booked yet (website enquiry)",
          selectedTime: "-",
        }),
      });

      if (!res.ok) throw new Error("Email request failed");

      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.grid} />
      <div className={styles.glow} />

      <div className={styles.inner}>
        {/* ---------------- LEFT ---------------- */}
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <span className={styles.pill}>
            <i /> Contact
          </span>

          <h1 className={styles.h1}>
            Tell us about your <span>website.</span>
          </h1>

          <p className={styles.lead}>
            Share a few details and we will get back to you on WhatsApp or email. Prefer to
            chat right now? Use the links below.
          </p>

          <div className={styles.cards}>
            <a className={styles.info} href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <span className={styles.icon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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
              </span>
              <span className={styles.infoText}>
                <small>WhatsApp</small>
                <strong>+91 96544 53575</strong>
              </span>
            </a>

            <a className={styles.info} href={`mailto:${EMAIL}`}>
              <span className={styles.icon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2" />
                  <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className={styles.infoText}>
                <small>Email</small>
                <strong>{EMAIL}</strong>
              </span>
            </a>

            <div className={styles.info}>
              <span className={styles.icon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
              <span className={styles.infoText}>
                <small>Location</small>
                <strong>Delhi, India</strong>
              </span>
            </div>
          </div>

          <div className={styles.social}>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Levicon on Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="5.5" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
              </svg>
            </a>
            <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Levicon on Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 21v-7.5h2.6l.5-3.2h-3.1V8.2c0-.9.3-1.6 1.7-1.6h1.5V3.8c-.3 0-1.2-.1-2.2-.1-2.3 0-3.8 1.4-3.8 3.9v2.7H8v3.2h2.7V21h2.8Z" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* ---------------- RIGHT ---------------- */}
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
        >
          {status === "sent" ? (
            <motion.div
              className={styles.done}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <span className={styles.check}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12.5l4.5 4.5L19 7.5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <h2>Thank you, {form.name.trim().split(" ")[0] || "friend"}!</h2>
              <p>
                We have received your message and will get back to you soon on WhatsApp or
                email.
              </p>

              <div className={styles.doneBtns}>
                <a className={styles.send} href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
                <a className={styles.ghost} href="/">
                  Back to home
                </a>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h2 className={styles.formTitle}>Start your project</h2>
              <p className={styles.formSub}>It takes about a minute. Fields marked * are required.</p>

              {/* hidden field for bots */}
              <input
                type="text"
                name="company_website"
                value={form.trap}
                onChange={(e) => set("trap", e.target.value)}
                className={styles.trap}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className={styles.two}>
                <div className={styles.field}>
                  <label htmlFor="name">Your name *</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    className={errors.name ? styles.bad : ""}
                    autoComplete="name"
                  />
                  {errors.name && <span className={styles.err}>{errors.name}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    className={errors.email ? styles.bad : ""}
                    autoComplete="email"
                  />
                  {errors.email && <span className={styles.err}>{errors.email}</span>}
                </div>
              </div>

              <div className={styles.two}>
                <div className={styles.field}>
                  <label htmlFor="phone">Phone / WhatsApp *</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className={errors.phone ? styles.bad : ""}
                    autoComplete="tel"
                  />
                  {errors.phone && <span className={styles.err}>{errors.phone}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="company">Company</label>
                  <input
                    id="company"
                    type="text"
                    placeholder="Your brand or company"
                    value={form.company}
                    onChange={(e) => set("company", e.target.value)}
                    autoComplete="organization"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <span className={styles.label}>What do you need? *</span>
                <div className={styles.chips} role="radiogroup" aria-label="What do you need?">
                  {SERVICES.map((s) => (
                    <button
                      type="button"
                      key={s}
                      role="radio"
                      aria-checked={form.service === s}
                      className={`${styles.chip} ${form.service === s ? styles.chipOn : ""}`}
                      onClick={() => set("service", s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {errors.service && <span className={styles.err}>{errors.service}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="budget">Budget (optional)</label>
                <select
                  id="budget"
                  value={form.budget}
                  onChange={(e) => set("budget", e.target.value)}
                >
                  <option value="">Select a range</option>
                  {BUDGETS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">Project details</label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about your business and what you want to build..."
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                />
              </div>

              {status === "error" && (
                <div className={styles.errBox}>
                  Something went wrong while sending. Please try again, or message us directly on{" "}
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>{" "}
                  or at {EMAIL}.
                </div>
              )}

              <button type="submit" className={styles.send} disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send message"}
                {status !== "sending" && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 17L17 7M17 7H9M17 7V15"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </main>
  );
}