import { Link } from "react-router-dom";

const TaxiServices = () => {
  return (
    <section className="page-section">

      <div className="page-heading">
        <p>TRAVEL COMFORTABLY</p>
        <h1>
          Taxi & <span>Cab Services</span>
        </h1>
      </div>

      <div className="service-grid">

        <div className="service-card">
          <span>01</span>
          <h2>Airport Transfers</h2>
          <p>
            Comfortable and reliable airport pickup and
            drop services.
          </p>
        </div>

        <div className="service-card">
          <span>02</span>
          <h2>Local Cabs</h2>
          <p>
            Book clean and comfortable cabs for local
            sightseeing.
          </p>
        </div>

        <div className="service-card">
          <span>03</span>
          <h2>Outstation Trips</h2>
          <p>
            Plan long-distance journeys with experienced
            drivers.
          </p>
        </div>

        <div className="service-card">
          <span>04</span>
          <h2>Corporate Travel</h2>
          <p>
            Professional transportation solutions for
            business travel.
          </p>
        </div>

      </div>

      <div className="service-cta">
        <h2>
          Need a ride for your
          <span> next journey?</span>
        </h2>

        <Link to="/contact" className="primary-btn">
          Book a Cab
        </Link>
      </div>

    </section>
  );
};

export default TaxiServices;