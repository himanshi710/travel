import { Link, useParams } from "react-router-dom";

const PackageDetails = () => {
  const { id } = useParams();

  return (
    <section className="package-details">

      <div className="details-hero">
        <div>
          <p>TRAVEL X EXPERIENCE</p>
          <h1>
            Premium <span>Travel Package</span>
          </h1>
          <p>
            Package #{id} • Customizable itinerary
          </p>
        </div>
      </div>

      <div className="details-container">

        <div className="details-main">

          <h2>About This Journey</h2>

          <p>
            Experience an unforgettable journey with comfortable
            stays, carefully planned sightseeing, local experiences
            and professional travel assistance.
          </p>

          <h2>Itinerary</h2>

          <div className="itinerary">
            <div>
              <b>Day 01</b>
              <span>Arrival & Hotel Check-in</span>
            </div>

            <div>
              <b>Day 02</b>
              <span>City Sightseeing & Local Experiences</span>
            </div>

            <div>
              <b>Day 03</b>
              <span>Adventure & Leisure Day</span>
            </div>

            <div>
              <b>Day 04</b>
              <span>Shopping & Departure</span>
            </div>
          </div>

          <h2>Package Includes</h2>

          <div className="include-grid">
            <span>✓ Hotel Stay</span>
            <span>✓ Daily Breakfast</span>
            <span>✓ Airport Transfer</span>
            <span>✓ Sightseeing</span>
            <span>✓ Travel Assistance</span>
            <span>✓ Private Transfers</span>
          </div>

        </div>

        <aside className="booking-card">
          <small>STARTING FROM</small>
          <h2>₹69,999</h2>

          <p>Per Person</p>

          <Link to="/contact" className="primary-btn">
            Enquire Now
          </Link>

          <Link to="/contact" className="secondary-btn">
            Customize Trip
          </Link>
        </aside>

      </div>

    </section>
  );
};

export default PackageDetails;