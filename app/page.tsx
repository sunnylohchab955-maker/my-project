import Header from "./components/Header";


const brands = [
  "Google",
  "Adobe",
  "Microsoft",
  "Shopify",
  "Stripe",
  "Sony",
];

export default function Home() {
  return (
    <>
      <Header />

      <main className="hero">

        {/* Background */}

        <div className="heroGrid"></div>
        <div className="heroGlow heroGlowOne"></div>
        <div className="heroGlow heroGlowTwo"></div>

        <section className="heroContainer">

          {/* LEFT */}

          <div className="heroContent">

            <div className="heroBadge">

              <span className="badgeDot"></span>

              Available Worldwide

            </div>

            <h1>

              Crafting

              <span> Digital Products </span>

              For The Future.

            </h1>

            <p>

              LeviconX builds premium websites, software,
              AI automation and digital experiences that
              transform ambitious businesses into industry leaders.

            </p>

            <div className="heroButtons">

              <a href="/contact" className="btnPrimary">

                Start Project

              </a>

              <a href="/portfolio" className="btnSecondary">

                View Work →

              </a>

            </div>

            <div className="heroTrust">

              <div className="trustImages">

                <span></span>
                <span></span>
                <span></span>

              </div>

              <div>

                <strong>120+</strong>

                <p>Businesses trust LeviconX</p>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="heroVisual">

            <div className="visualGlow"></div>

            <div className="visualCircle">

              <div className="ring ring1"></div>
              <div className="ring ring2"></div>
              <div className="ring ring3"></div>

              <div className="centerOrb"></div>

              <span className="particle p1"></span>
              <span className="particle p2"></span>
              <span className="particle p3"></span>
              <span className="particle p4"></span>
              <span className="particle p5"></span>

            </div>

          </div>

        </section>

        {/* BRAND STRIP */}

        <section className="brandSection">

          <p>Trusted by leading companies</p>

          <div className="brandRow">

            {brands.map((brand) => (

              <span key={brand}>{brand}</span>

            ))}

          </div>

        </section>

        

        {/* SCROLL */}

        <div className="scrollDown">

          <span></span>

        </div>


<section className="featured">

  <div className="sectionHeading">

    <span>Selected Work</span>

    <h2>
      Building brands that
      <br />
      people remember.
    </h2>

  </div>

  <div className="projectGrid">

    <a href="#" className="projectCard">

      <div className="projectImage image1"></div>

      <div className="projectContent">

        <div>

          <h3>Luxury Real Estate</h3>

          <p>Website • Branding</p>

        </div>

        <span>↗</span>

      </div>

    </a>

    <a href="#" className="projectCard">

      <div className="projectImage image2"></div>

      <div className="projectContent">

        <div>

          <h3>AI SaaS Platform</h3>

          <p>UI / UX • Development</p>

        </div>

        <span>↗</span>

      </div>

    </a>

    <a href="#" className="projectCard">

      <div className="projectImage image3"></div>

      <div className="projectContent">

        <div>

          <h3>Ecommerce Brand</h3>

          <p>Shopify • CRO</p>

        </div>

        <span>↗</span>

      </div>

    </a>

  </div>

</section>




{/* ================= MARQUEE ================= */}
<section className="marquee">

  <div className="marqueeTrack">
    {[...Array(2)].map((_, loop) => (
      <div key={loop} className="marqueeContent">
        {[
          "Premium UI/UX",
          "Performance Focused",
          "Fast Loading Websites",
          "SEO Optimized",
          "High Conversion Design",
          "Mobile First Approach",
        ].map((item, i) => (
          <div key={i} className="marqueeItem">
            <span className="text">{item}</span>
            <div className="ring"></div>
          </div>
        ))}
      </div>
    ))}
  </div>

</section>


{/* ================= ABOUT US ================= */}

<section className="about">
  <div className="container">

    <div className="aboutGrid">

      {/* Left Content */}

      <div className="aboutContent">

        <span className="sectionTag">
          ABOUT LEVICONX
        </span>

        <h2 className="aboutTitle">
          Building Digital Experiences That Drive Business Growth
        </h2>

        <p className="aboutText">
          At <strong>LeviconX</strong>, we craft premium websites that combine
          creativity, strategy, and cutting-edge technology. Every website is
          designed to deliver exceptional user experiences, lightning-fast
          performance, and measurable business growth.
        </p>

        <p className="aboutText">
          Whether you're launching a startup, growing your business, or
          redesigning your online presence, we build websites that help brands
          stand out, engage customers, and convert visitors into loyal clients.
        </p>

        <div className="featureGrid">

          <div className="featureCard">
            <span>🚀</span>
            <h4>Performance</h4>
            <p>Fast, optimized websites built for speed.</p>
          </div>

          <div className="featureCard">
            <span>🎨</span>
            <h4>Premium Design</h4>
            <p>Modern UI/UX crafted for your brand.</p>
          </div>

          <div className="featureCard">
            <span>📱</span>
            <h4>Responsive</h4>
            <p>Perfect experience on every device.</p>
          </div>

          <div className="featureCard">
            <span>🔍</span>
            <h4>SEO Ready</h4>
            <p>Built to rank higher on search engines.</p>
          </div>

        </div>

        <a href="/contact" className="aboutBtn">
          Let's Build Together →
        </a>

      </div>

      {/* Right Image */}

      <div className="aboutImage">

        <img
          src="/images/about.png"
          alt="LeviconX Web Design"
        />

      </div>

    </div>

  </div>
</section>

      </main>

      
    </>
  );
}