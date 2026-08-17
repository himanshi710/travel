import { Link } from "react-router-dom";

const tours = [
  {
    title: "Dubai Luxury",
    location: "Dubai, UAE",
    days: "5 Days / 4 Nights",
    price: "₹69,999",
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Bali Paradise",
    location: "Bali, Indonesia",
    days: "6 Days / 5 Nights",
    price: "₹74,999",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Maldives Luxury",
    location: "Maldives",
    days: "5 Days / 4 Nights",
    price: "₹89,999",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Thailand Escape",
    location: "Thailand",
    days: "6 Days / 5 Nights",
    price: "₹64,999",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80",
  },
];

const InternationalTours = () => {
  return (
    <section className="page-section">
      <div className="page-heading">
        <p>GO BEYOND BORDERS</p>
        <h1>
          International <span>Tours</span>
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

                <Link to={`/package/${index + 10}`}>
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

export default InternationalTours;