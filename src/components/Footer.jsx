import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="luxury-footer">

      {/* HERO CTA */}
      <div className="footer-hero">

        <span>✦ YOUR NEXT ADVENTURE AWAITS</span>

        <h2>
          Where will you
          <br />
          <em>go next?</em>
        </h2>

        <Link to="/contact" className="footer-main-btn">
          Plan Your Journey <b>↗</b>
        </Link>

      </div>

      {/* BRAND */}
      <div className="footer-brand-name">
        VOY<span>ARA</span>
      </div>

      {/* NEWSLETTER */}
      <div className="footer-newsletter">

        <div>
          <small>STAY INSPIRED</small>

          <h3>
            Get travel inspiration
            <br />
            in your inbox.
          </h3>
        </div>

        <div className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
          />

          <button>
            Subscribe <span>↗</span>
          </button>
        </div>

      </div>

      {/* FOOTER LINKS */}
      <div className="footer-links">

        <div className="footer-about">

          <span className="footer-label">
            VOYARA
          </span>

          <p>
            Discover beautiful destinations, unforgettable
            experiences and thoughtfully designed journeys
            created for travellers who want more.
          </p>

          <div className="footer-socials">
            <a href="#">IG</a>
            <a href="#">FB</a>
            <a href="#">YT</a>
            <a href="#">IN</a>
          </div>

        </div>

        <div className="footer-menu">

          <span>EXPLORE</span>

          <Link to="/destinations">
            Destinations
          </Link>

          <Link to="/packages">
            Tour Packages
          </Link>

          <Link to="/offers">
            Exclusive Offers
          </Link>

          <Link to="/gallery">
            Gallery
          </Link>

        </div>

        <div className="footer-menu">

          <span>EXPERIENCES</span>

          <Link to="/packages">
            Domestic
          </Link>

          <Link to="/packages">
            International
          </Link>

          <Link to="/packages">
            Honeymoon
          </Link>

          <Link to="/packages">
            Family Holidays
          </Link>

        </div>

        <div className="footer-menu footer-contact">

          <span>GET IN TOUCH</span>

          <p>📍 India</p>
          <p>📞 +91 00000 00000</p>
          <p>✉ info@voyara.com</p>

          <Link
            to="/contact"
            className="footer-contact-btn"
          >
            Contact Us <b>↗</b>
          </Link>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">

        <span>
          © 2026 VOYARA
        </span>

        <div>
          <Link to="/about">
            About
          </Link>

          <Link to="/contact">
            Contact
          </Link>

          <span>
            Made for explorers ✦
          </span>
        </div>

      </div>

    </footer>
  );
};

export default Footer;