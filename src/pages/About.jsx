const About = () => {
  return (
    <section className="about-page">

      {/* HEADER */}

      <div className="about-header">

        <div>
          <span className="about-label">
            ✦ GET TO KNOW US
          </span>

          <h1>
            We don't just
            <br />
            plan <span>trips.</span>
          </h1>

          <p className="about-tagline">
            We create journeys that stay with you.
          </p>
        </div>

        <div className="about-intro">
          <span>TRAVEL X</span>

          <p>
            Your trusted travel partner for thoughtfully
            designed holidays, unforgettable experiences
            and journeys made around you.
          </p>
        </div>

      </div>

      {/* STORY */}

      <div className="about-story">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=90"
            alt="Travel experience"
          />

          <div className="about-image-text">
            <span>EST.</span>
            <strong>TRAVEL X</strong>
            <small>JOURNEYS • EXPERIENCES • MEMORIES</small>
          </div>
        </div>

        <div className="about-content">

          <span className="section-small">
            OUR STORY
          </span>

          <h2>
            Travel is not just
            <br />
            about <span>places.</span>
          </h2>

          <p>
            At Travel X, we believe every journey should feel
            personal. That's why we go beyond simply booking
            flights and hotels.
          </p>

          <p>
            From relaxing beach holidays and romantic
            honeymoon escapes to family adventures and
            luxury international experiences, we carefully
            design every trip around your style, comfort
            and expectations.
          </p>

          <p>
            Our goal is simple — to make planning effortless
            and your travel experience truly unforgettable.
          </p>

          <div className="about-sign">
            <strong>Travel X</strong>
            <span>Your journey. Our passion.</span>
          </div>

        </div>

      </div>

      {/* STATS */}

      <div className="about-stats">

        <div>
          <strong>50+</strong>
          <span>DESTINATIONS</span>
        </div>

        <div>
          <strong>1000+</strong>
          <span>HAPPY TRAVELLERS</span>
        </div>

        <div>
          <strong>10+</strong>
          <span>YEARS OF EXPERIENCE</span>
        </div>

        <div>
          <strong>24/7</strong>
          <span>TRAVEL SUPPORT</span>
        </div>

      </div>

      {/* WHY US */}

      <div className="about-why">

        <div>
          <span className="section-small">
            WHY TRAVEL X
          </span>

          <h2>
            Designed around
            <br />
            <span>you.</span>
          </h2>
        </div>

        <div className="about-features">

          <div>
            <b>01</b>
            <h3>Personalized Journeys</h3>
            <p>
              Every itinerary is thoughtfully designed
              according to your travel style and needs.
            </p>
          </div>

          <div>
            <b>02</b>
            <h3>Handpicked Experiences</h3>
            <p>
              Discover carefully selected stays,
              destinations and experiences.
            </p>
          </div>

          <div>
            <b>03</b>
            <h3>Transparent Planning</h3>
            <p>
              Clear pricing and carefully planned
              itineraries with no unnecessary surprises.
            </p>
          </div>

          <div>
            <b>04</b>
            <h3>24/7 Support</h3>
            <p>
              We're there throughout your journey
              whenever you need assistance.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;