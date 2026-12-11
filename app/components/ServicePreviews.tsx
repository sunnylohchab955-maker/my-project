import styles from "./ServicePreviews.module.css";

function Dots() {
  return (
    <span className={styles.dots}>
      <i />
      <i />
      <i />
    </span>
  );
}

/* ---------------- SHOPIFY ---------------- */

export function ShopifyPreview() {
  return (
    <div className={`${styles.win} ${styles.light}`}>
      <div className={styles.bar}>
        <Dots />
        <span className={styles.url}>yourstore.com/products/hoodie</span>
        <span className={styles.cart}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 8h12l-1 12H7L6 8Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M9 8a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="2" />
          </svg>
          <b className={styles.count}>
            <em className={styles.c0}>0</em>
            <em className={styles.c1}>1</em>
          </b>
        </span>
      </div>

      <div className={styles.shopBody}>
        <div className={styles.shopImg}>
          <span />
        </div>

        <div className={styles.shopInfo}>
          <span className={styles.sTag}>New arrival</span>
          <strong>Oversized Hoodie</strong>
          <span className={styles.price}>
            ₹2,499 <s>₹3,299</s>
          </span>
          <div className={styles.sizes}>
            <i>S</i>
            <i className={styles.on}>M</i>
            <i>L</i>
          </div>
          <button className={styles.buy} type="button" tabIndex={-1}>
            <span className={styles.lblA}>Add to cart</span>
            <span className={styles.lblB}>Added ✓</span>
          </button>
        </div>

        <div className={styles.toast}>✓ Added to cart</div>
      </div>
    </div>
  );
}

/* ---------------- WORDPRESS ---------------- */

export function WordpressPreview() {
  return (
    <div className={`${styles.win} ${styles.light}`}>
      <div className={styles.bar}>
        <Dots />
        <span className={styles.url}>yoursite.com/wp-admin</span>
        <button className={styles.publish} type="button" tabIndex={-1}>
          <span className={styles.lblA}>Publish</span>
          <span className={styles.lblB}>Published ✓</span>
        </button>
      </div>

      <div className={styles.wpBody}>
        <div className={styles.side}>
          <i className={styles.on} />
          <i />
          <i />
          <i />
        </div>

        <div className={styles.canvas}>
          <div className={styles.blkH} />
          <div className={styles.blkImg} />
          <div className={styles.blkT} />
          <div className={styles.blkT2} />
          <span className={styles.live}>● Live</span>
        </div>
      </div>

      <svg className={styles.cursor} width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 3l14 8-6 2-2 6L5 3Z"
          fill="#0b0b0c"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/* ---------------- CODE ---------------- */

export function CodePreview() {
  return (
    <div className={`${styles.win} ${styles.dark}`}>
      <div className={styles.bar}>
        <Dots />
        <span className={styles.file}>app/page.tsx</span>
        <span className={styles.score}>
          <span className={styles.ring}>100</span>
          Lighthouse
        </span>
      </div>

      <div className={styles.code}>
        <span className={styles.ln} style={{ animationDelay: "0s" }}>
          <b className={styles.k}>const</b> site = <b className={styles.k}>await</b>{" "}
          <b className={styles.f}>build</b>({"{"}
        </span>
        <span className={styles.ln} style={{ animationDelay: "0.8s" }}>
          {"  "}stack: <b className={styles.s}>{'"Next.js"'}</b>,
        </span>
        <span className={styles.ln} style={{ animationDelay: "1.6s" }}>
          {"  "}speed: <b className={styles.n}>100</b>,
        </span>
        <span className={styles.ln} style={{ animationDelay: "2.4s" }}>
          {"  "}seo: <b className={styles.n}>true</b>,
        </span>
        <span className={styles.ln} style={{ animationDelay: "3.2s" }}>
          {"});"}
        </span>
        <span className={styles.ln} style={{ animationDelay: "4s" }}>
          <b className={styles.ok}>✓ Deployed in 1.2s</b>
        </span>
      </div>
    </div>
  );
}