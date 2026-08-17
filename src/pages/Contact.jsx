import { useState } from "react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-page">

      {/* HEADER */}

      <div className="contact-header">

        <div>
          <span className="contact-label">
            ✦ LET'S PLAN YOUR JOURNEY
          </span>

          <h1>
            Your journey
            <br />
            starts <span>here.</span>
          </h1>
        </div>

        <p>
          Have a destination in mind? Tell us what you're
          dreaming of and our travel experts will help turn
          your idea into a beautifully planned journey.
        </p>

      </div>

      {/* MAIN */}

      <div className="contact-layout">

        {/* LEFT */}

        <div className="contact-info">

          <span className="contact-small">
            GET IN TOUCH
          </span>

          <h2>
            Let's create
            <br />
            something <span>unforgettable.</span>
          </h2>

          <p>
            Whether you're planning a romantic escape,
            family holiday, adventure trip or luxury
            international vacation, we're here to help
            you every step of the way.
          </p>

          <div className="contact-details">

            <div className="contact-detail">
              <span>01</span>
              <div>
                <b>Location</b>
                <p>India</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>02</span>
              <div>
                <b>Call Us</b>
                <p>+91 00000 00000</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>03</span>
              <div>
                <b>Email</b>
                <p>info@travelx.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>04</span>
              <div>
                <b>Availability</b>
                <p>24/7 Travel Support</p>
              </div>
            </div>

          </div>

          <div className="contact-note">
            ✦ We usually respond within 24 hours.
          </div>

        </div>

        {/* FORM */}

        <div className="contact-form-wrapper">

          <div className="form-top">
            <span>TRIP ENQUIRY</span>
            <small>01 — 05</small>
          </div>

          {submitted ? (
            <div className="success-message">
              <span>✦</span>
              <h2>Thank You!</h2>
              <p>
                Your enquiry has been received.
                Our travel expert will contact you soon.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="primary-btn"
              >
                Send Another Enquiry ↗
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <input
                  type="text"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                />

              </div>

              <div className="form-row">

                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                />

                <select defaultValue="" required>
                  <option value="" disabled>
                    Select Travel Type
                  </option>
                  <option>Domestic Holiday</option>
                  <option>International Holiday</option>
                  <option>Honeymoon</option>
                  <option>Family Holiday</option>
                  <option>Luxury Travel</option>
                  <option>Adventure Travel</option>
                </select>

              </div>

              <select defaultValue="" required>
                <option value="" disabled>
                  Select Destination
                </option>
                <option>Goa</option>
                <option>Kashmir</option>
                <option>Kerala</option>
                <option>Rajasthan</option>
                <option>Manali</option>
                <option>Dubai</option>
                <option>Thailand</option>
                <option>Singapore</option>
                <option>Bali</option>
                <option>Maldives</option>
                <option>Paris</option>
                <option>Switzerland</option>
              </select>

              <div className="form-row">

                <input
                  type="date"
                  required
                />

                <select defaultValue="">
                  <option value="" disabled>
                    Travellers
                  </option>
                  <option>1–2 Travellers</option>
                  <option>3–5 Travellers</option>
                  <option>6–10 Travellers</option>
                  <option>10+ Travellers</option>
                </select>

              </div>

              <textarea
                rows="5"
                placeholder="Tell us about your dream trip..."
                required
              ></textarea>

              <button
                type="submit"
                className="primary-btn"
              >
                Send Enquiry
                <span>↗</span>
              </button>

            </form>
          )}

        </div>

      </div>

      {/* BOTTOM */}

      <div className="contact-bottom">

        <span>TRAVEL X</span>

        <p>
          Wherever you go,
          <strong> we'll help you get there.</strong>
        </p>

      </div>

    </section>
  );
};

export default Contact;