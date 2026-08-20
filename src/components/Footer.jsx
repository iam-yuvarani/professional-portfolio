import "./Footer.css";

function Footer() {
  return (
    <footer className="portfolio-footer">

      {/* =========================================
          TOP LINE
      ========================================= */}
      <div className="footer-line"></div>


      {/* =========================================
          INTRO
      ========================================= */}
      <div className="footer-intro">
        <h2>Build. Create. Launch.</h2>

        <p>
          Turning ideas into fast, responsive, and meaningful
          digital experiences.
        </p>
      </div>


      {/* =========================================
          FOOTER COLUMNS
      ========================================= */}
      <div className="footer-columns">

        {/* BRAND */}
        <div className="footer-brand">
          <div className="footer-logo">
            Y
          </div>

          <h3>
            YUVARANI
            <br />
            FRONTENT DEVELOPER
          </h3>

          <p>
            Crafting modern websites with clean design,
            smooth interactions, and thoughtful user experiences.
          </p>
        </div>


        {/* EXPLORE */}
        <div className="footer-column">
          <h4>Explore</h4>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>


        {/* SERVICES */}
        <div className="footer-column">
          <h4>What I Creates</h4>

          <a href="#Digital-Experiences">
           Digital Experiences
          </a>

          <a href="#nteractive-Interfaces">
           Interactive Interfaces
          </a>

          <a href="#responsive">
            Responsive Websites
          </a>

          <a href="#Creative">
           Creative Development
          </a>
        </div>


        {/* CONNECT */}
        <div className="footer-column">
          <h4>Connect</h4>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:your-email@example.com">
            Email
          </a>
        </div>

      </div>


      {/* =========================================
          BOTTOM
      ========================================= */}
      <div className="footer-bottom">

        <p>
          © 2026 Yuvarani. All rights reserved.
        </p>

        <p>
          Designed &amp; built with passion.
        </p>

      </div>

    </footer>
  );
}

export default Footer;