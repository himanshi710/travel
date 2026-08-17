import { Link } from "react-router-dom";

const tours = [
  {
    title: "Goa Escape",
    location: "Goa, India",
    days: "4 Days / 3 Nights",
    price: "₹24,999",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Kashmir Paradise",
    location: "Kashmir, India",
    days: "6 Days / 5 Nights",
    price: "₹39,999",
    image:
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Kerala Bliss",
    location: "Kerala, India",
    days: "5 Days / 4 Nights",
    price: "₹32,999",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Royal Rajasthan",
    location: "Rajasthan, India",
    days: "7 Days / 6 Nights",
    price: "₹42,999",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80",
  },
];

const DomesticTours = () => {
  return (
    <section className="page-section">
      <div className="page-heading">
        <p>DISCOVER INDIA</p>
        <h1>
          Domestic <span>Tours</span>
        </h1>
      </div>

      <div className="tour-grid">
        {tours.map((tour, index) => (
          <div className="tour-card" key={tour.title}>
            <img src={tour.image} alt={tour.title} />

            <div className="tour-info">
              <span>{tour.location}</span>
              <h2>{tour.title}</h2>
              <p>{tour.days}</p>

              <div className="tour-bottom">
                <strong>{tour.price}</strong>

                <Link to={`/package/${index + 1}`}>
                  View Tour →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DomesticTours;