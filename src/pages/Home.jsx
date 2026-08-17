import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">

      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <p className="hero-small">
            DISCOVER • EXPLORE • EXPERIENCE
          </p>

          <h1>
            Explore The
            <br />
            <span>World With Us.</span>
          </h1>

          <p className="hero-description">
            Create unforgettable memories with our carefully
            crafted travel experiences and premium holiday packages.
          </p>

          <div className="hero-buttons">
            <Link to="/destinations" className="primary-btn">
              Explore Destinations
            </Link>

            <Link to="/packages" className="secondary-btn">
              View Packages
            </Link>
          </div>

        </div>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <div></div>
        </div>

      </section>

      <section className="section">
        <div className="section-heading">
          <p>WHERE DO YOU WANT TO GO?</p>
          <h2>
            Popular <span>Destinations</span>
          </h2>
        </div>

        <div className="destination-grid">

          <div className="destination-card">
            <div className="destination-content">
              <small>INDIA</small>
              <h3>Goa</h3>
              <p>Beaches • Nightlife • Adventure</p>
            </div>
          </div>

          <div className="destination-card">
            <div className="destination-content">
              <small>INDIA</small>
              <h3>Kashmir</h3>
              <p>Mountains • Lakes • Nature</p>
            </div>
          </div>

          <div className="destination-card">
            <div className="destination-content">
              <small>INTERNATIONAL</small>
              <h3>Dubai</h3>
              <p>Luxury • Shopping • Adventure</p>
            </div>
          </div>

        </div>
      </section>

      <section className="dark-section">

        <div className="section-heading">
          <p>TRAVEL YOUR WAY</p>
          <h2>
            Why Choose <span>Travel X?</span>
          </h2>
        </div>

        <div className="features">

          <div className="feature-card">
            <div className="feature-number">01</div>
            <h3>Personalized Trips</h3>
            <p>
              Travel experiences designed according to
              your interests and budget.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-number">02</div>
            <h3>Best Experiences</h3>
            <p>
              Discover destinations and experiences
              beyond ordinary tourism.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-number">03</div>
            <h3>24/7 Assistance</h3>
            <p>
              Our travel experts are always available
              whenever you need help.
            </p>
          </div>

        </div>

      </section>

      <section className="cta-section">

        <p>YOUR NEXT ADVENTURE STARTS HERE</p>

        <h2>
          Ready To Explore
          <br />
          Something <span>Beautiful?</span>
        </h2>

        <Link to="/contact" className="primary-btn">
          Plan My Journey
        </Link>

      </section>

    </div>
  );
};

export default Home;