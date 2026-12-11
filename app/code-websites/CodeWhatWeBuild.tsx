"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./CodeWhatWeBuild.module.css";

const icon = (children: React.ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

/* EDIT: titles, text, bullets and tools. view = which preview to draw */
const items = [
  {
    title: "Web apps",
    short: "Custom apps with logins, roles and dashboards.",
    long: "Full web applications built around how your business works, with secure logins, different user roles and a clean interface.",
    view: "app",
    label: "app.yourbrand.com",
    good: ["User accounts and roles", "Forms, uploads and workflows", "Built to grow with you"],
    tools: ["Next.js", "React", "Node.js", "MySQL"],
    icon: icon(
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="13" y1="9" x2="17" y2="9" />
        <line x1="13" y1="13" x2="17" y2="13" />
      </>
    ),
  },
  {
    title: "Admin and student panels",
    short: "Login-based panels to manage people and records.",
    long: "Panels where your team or students can log in, view records and manage data, without spreadsheets and paperwork.",
    view: "panel",
    label: "panel.yourbrand.com",
    good: ["Secure login for each user", "Lists, search and reports", "Easy for staff to use"],
    tools: ["PHP", "MySQL", "HTML5", "CSS3"],
    icon: icon(
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    title: "Business websites",
    short: "Fast, custom-coded company sites.",
    long: "Hand-coded websites with no heavy themes or plugins, so pages stay fast and the design is exactly what you asked for.",
    view: "site",
    label: "yourbrand.com",
    good: ["Fast loading pages", "Fully custom design", "SEO-friendly structure"],
    tools: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    icon: icon(
      <>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </>
    ),
  },
  {
    title: "Landing pages",
    short: "One focused page for ads and campaigns.",
    long: "A single page designed to turn visitors into enquiries, built light so it loads quickly on any phone.",
    view: "landing",
    label: "offer.yourbrand.com",
    good: ["Built for one clear goal", "Lead forms that work", "Mobile-first and light"],
    tools: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    icon: icon(
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
  },
  {
    title: "Custom dashboards",
    short: "Charts and reports from your own data.",
    long: "See your numbers in one place, with charts, filters and reports built on your data instead of a generic template.",
    view: "dash",
    label: "dash.yourbrand.com",
    good: ["Charts, tables and filters", "Connects to your database", "Clear view of what matters"],
    tools: ["React", "Node.js", "MySQL", "TypeScript"],
    icon: icon(
      <>
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </>
    ),
  },
  {
    title: "APIs and integrations",
    short: "Connect your site to other tools and services.",
    long: "We connect your website to payment gateways, forms, CRMs and other services, so your tools talk to each other automatically.",
    view: "api",
    label: "api.yourbrand.com",
    good: ["REST APIs", "Payments and notifications", "Secure and documented"],
    tools: ["Node.js", "PHP", "REST APIs", "MySQL"],
    icon: icon(
      <>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </>
    ),
  },
];

type Token = [string, string];
const apiLines: Token[][] = [
  [["GET", "k"], [" /api/orders", "p"]],
  [["{", "p"]],
  [['  "status": ', "p"], ['"ok"', "s"], [",", "p"]],
  [['  "total": ', "p"], ["128", "n"], [",", "p"]],
  [['  "data": [ ... ]', "p"]],
  [["}", "p"]],
];

const LEAD = "Pick a type to see what it looks like and which tools we use to build it.";

/* delay in milliseconds, read by the CSS animation */
const d = (ms: number): CSSProperties => ({ "--d": `${ms}ms` }) as CSSProperties;

/* starts the animation only when that block scrolls into view */
function useInView<T extends HTMLElement>(threshold = 0.1) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, shown] as const;
}

/* one word at a time, each word stays once shown */
function Words({
  text,
  start = 0,
  step = 60,
  className = "",
}: {
  text: string;
  start?: number;
  step?: number;
  className?: string;
}) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span
            aria-hidden
            className={`${styles.r} ${styles.word} ${className}`}
            style={d(start + i * step)}
          >
            {w}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/* small CSS previews, one per project type */
function Mock({ view }: { view: string }) {
  if (view === "app") {
    return (
      <div className={styles.mApp}>
        <div className={styles.mSide}>
          <span className={styles.on} />
          <span />
          <span />
          <span />
        </div>
        <div className={styles.mCards}>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }

  if (view === "panel") {
    return (
      <div className={styles.mPanel}>
        <div className={styles.mHead}>
          <b />
          <em />
        </div>
        {[0, 1, 2, 3, 4].map((n) => (
          <div key={n} className={styles.mRow}>
            <span className={styles.av} />
            <i />
            <i />
            <em />
          </div>
        ))}
      </div>
    );
  }

  if (view === "site") {
    return (
      <div className={styles.mSite}>
        <div className={styles.mNav}>
          <b />
          <span />
          <span />
          <span />
        </div>
        <div className={styles.mHero}>
          <div className={styles.mText}>
            <u />
            <u />
            <s />
            <div className={styles.mBtn} />
          </div>
          <div className={styles.mImg} />
        </div>
        <div className={styles.mTrio}>
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }

  if (view === "landing") {
    return (
      <div className={styles.mLand}>
        <div className={styles.mBadge} />
        <u />
        <u />
        <s />
        <div className={styles.mForm}>
          <i />
          <div className={styles.mBtn} />
        </div>
      </div>
    );
  }

  if (view === "dash") {
    return (
      <div className={styles.mDash}>
        <div className={styles.mStats}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.mChart}>
          {[34, 52, 40, 68, 50, 86, 62, 94].map((h, n) => (
            <b key={n} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.mApi}>
      {apiLines.map((line, n) => (
        <div key={n}>
          {line.map(([t, c], j) => (
            <span key={j} className={styles[`t_${c}`]}>
              {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function CodeWhatWeBuild() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [headRef, headShow] = useInView<HTMLDivElement>(0.2);
  const [bodyRef, bodyShow] = useInView<HTMLDivElement>(0.1);

  /* auto cycle until the visitor clicks something */
  useEffect(() => {
    if (!auto || !bodyShow) return;
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), 4500);
    return () => clearInterval(t);
  }, [auto, bodyShow]);

  const current = items[active];

  return (
    <section className={styles.section} id="what-we-build">
      <div className={styles.container}>
        {/* HEADER */}
        <div ref={headRef} className={headShow ? styles.show : ""}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> What we build
          </span>

          <div className={styles.headRow}>
            <h2 className={styles.title} aria-label="Built from scratch, built to fit.">
              <Words text="Built from scratch," start={120} step={90} />
              <Words text="built to fit." start={390} step={90} className={styles.accent} />
            </h2>

            <p className={styles.lead} aria-label={LEAD}>
              <Words text={LEAD} start={650} step={28} />
            </p>
          </div>
        </div>

        {/* BODY */}
        <div
          ref={bodyRef}
          className={`${styles.body} ${bodyShow ? styles.show : ""}`}
        >
          {/* LIST */}
          <ul className={styles.list}>
            {items.map((item, i) => (
              <li key={item.title} className={styles.r} style={d(i * 90)}>
                <button
                  type="button"
                  className={`${styles.row} ${i === active ? styles.rowOn : ""}`}
                  onClick={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                  aria-pressed={i === active}
                >
                  <span className={styles.iconBox}>{item.icon}</span>
                  <span className={styles.rowText}>
                    <strong>{item.title}</strong>
                    <small>{item.short}</small>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* PANEL */}
          <div className={`${styles.panel} ${styles.r}`} style={d(300)}>
            <div className={styles.window}>
              <div className={styles.bar}>
                <i />
                <i />
                <i />
                <span className={styles.url}>{current.label}</span>
              </div>
              <div key={`m-${active}`} className={styles.screen}>
                <Mock view={current.view} />
              </div>
            </div>

            <div key={`i-${active}`} className={styles.info}>
              <h3 className={styles.infoTitle}>{current.title}</h3>
              <p className={styles.infoText}>{current.long}</p>

              <ul className={styles.good}>
                {current.good.map((g) => (
                  <li key={g}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {g}
                  </li>
                ))}
              </ul>

              <div className={styles.chips}>
                <span className={styles.built}>Built with</span>
                {current.tools.map((t) => (
                  <span key={t} className={styles.chip}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}