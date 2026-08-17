import { useState } from "react";
import { Link } from "react-router-dom";

const packages = [
  // =========================
  // DOMESTIC
  // =========================

  {
    id: 1,
    title: "Goa Beach Escape",
    location: "Goa, India",
    category: "Domestic",
    duration: "4 Days / 3 Nights",
    price: "₹24,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 2,
    title: "Kashmir Paradise",
    location: "Kashmir, India",
    category: "Domestic",
    duration: "6 Days / 5 Nights",
    price: "₹39,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 3,
    title: "Kerala Serenity",
    location: "Kerala, India",
    category: "Domestic",
    duration: "5 Days / 4 Nights",
    price: "₹32,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 4,
    title: "Royal Rajasthan",
    location: "Rajasthan, India",
    category: "Domestic",
    duration: "7 Days / 6 Nights",
    price: "₹42,999",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 5,
    title: "Manali Mountain Escape",
    location: "Manali, India",
    category: "Domestic",
    duration: "5 Days / 4 Nights",
    price: "₹29,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 6,
    title: "Ladakh Adventure",
    location: "Ladakh, India",
    category: "Domestic",
    duration: "7 Days / 6 Nights",
    price: "₹44,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 7,
    title: "Andaman Island Retreat",
    location: "Andaman, India",
    category: "Domestic",
    duration: "6 Days / 5 Nights",
    price: "₹46,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 8,
    title: "Himachal Scenic Escape",
    location: "Himachal Pradesh, India",
    category: "Domestic",
    duration: "6 Days / 5 Nights",
    price: "₹35,999",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=90",
  },

  // =========================
  // INTERNATIONAL
  // =========================

  {
    id: 9,
    title: "Dubai Luxury Experience",
    location: "Dubai, UAE",
    category: "International",
    duration: "5 Days / 4 Nights",
    price: "₹69,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 10,
    title: "Thailand Tropical Escape",
    location: "Thailand",
    category: "International",
    duration: "6 Days / 5 Nights",
    price: "₹64,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 11,
    title: "Singapore Explorer",
    location: "Singapore",
    category: "International",
    duration: "5 Days / 4 Nights",
    price: "₹59,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 12,
    title: "Bali Island Discovery",
    location: "Bali, Indonesia",
    category: "International",
    duration: "6 Days / 5 Nights",
    price: "₹67,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 13,
    title: "Vietnam Heritage Journey",
    location: "Vietnam",
    category: "International",
    duration: "7 Days / 6 Nights",
    price: "₹72,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 14,
    title: "Malaysia City Escape",
    location: "Malaysia",
    category: "International",
    duration: "5 Days / 4 Nights",
    price: "₹54,999",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 15,
    title: "Europe Highlights",
    location: "Europe",
    category: "International",
    duration: "9 Days / 8 Nights",
    price: "₹1,39,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 16,
    title: "Australia Explorer",
    location: "Australia",
    category: "International",
    duration: "10 Days / 9 Nights",
    price: "₹1,59,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1400&q=90",
  },

  // =========================
  // HONEYMOON
  // =========================

  {
    id: 17,
    title: "Bali Romantic Escape",
    location: "Bali, Indonesia",
    category: "Honeymoon",
    duration: "6 Days / 5 Nights",
    price: "₹74,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 18,
    title: "Maldives Romance",
    location: "Maldives",
    category: "Honeymoon",
    duration: "5 Days / 4 Nights",
    price: "₹89,999",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 19,
    title: "Paris Romantic Escape",
    location: "Paris, France",
    category: "Honeymoon",
    duration: "7 Days / 6 Nights",
    price: "₹1,29,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 20,
    title: "Switzerland Dream Trip",
    location: "Switzerland",
    category: "Honeymoon",
    duration: "8 Days / 7 Nights",
    price: "₹1,49,999",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 21,
    title: "Santorini Love Escape",
    location: "Santorini, Greece",
    category: "Honeymoon",
    duration: "7 Days / 6 Nights",
    price: "₹1,39,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 22,
    title: "Mauritius Honeymoon",
    location: "Mauritius",
    category: "Honeymoon",
    duration: "6 Days / 5 Nights",
    price: "₹94,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 23,
    title: "Dubai Couple Escape",
    location: "Dubai, UAE",
    category: "Honeymoon",
    duration: "5 Days / 4 Nights",
    price: "₹79,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=90",
  },

  // =========================
  // FAMILY
  // =========================

  {
    id: 24,
    title: "Kerala Family Holiday",
    location: "Kerala, India",
    category: "Family",
    duration: "6 Days / 5 Nights",
    price: "₹36,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 25,
    title: "Rajasthan Family Tour",
    location: "Rajasthan, India",
    category: "Family",
    duration: "7 Days / 6 Nights",
    price: "₹44,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 26,
    title: "Goa Family Vacation",
    location: "Goa, India",
    category: "Family",
    duration: "5 Days / 4 Nights",
    price: "₹31,999",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 27,
    title: "Kashmir Family Adventure",
    location: "Kashmir, India",
    category: "Family",
    duration: "7 Days / 6 Nights",
    price: "₹47,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 28,
    title: "Singapore Family Fun",
    location: "Singapore",
    category: "Family",
    duration: "6 Days / 5 Nights",
    price: "₹69,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 29,
    title: "Dubai Family Experience",
    location: "Dubai, UAE",
    category: "Family",
    duration: "6 Days / 5 Nights",
    price: "₹74,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 30,
    title: "Thailand Family Escape",
    location: "Thailand",
    category: "Family",
    duration: "7 Days / 6 Nights",
    price: "₹69,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=90",
  },
];

const filters = [
  "All",
  "Domestic",
  "International",
  "Honeymoon",
  "Family",
];

const Packages = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter(
          (item) => item.category === activeFilter
        );

  return (
    <section className="packages-page">

      {/* HEADER */}
      <div className="packages-header">
        <div>
          <span className="packages-label">
            ✦ CURATED TRAVEL EXPERIENCES
          </span>

          <h1>
            Tour <span>Packages</span>
          </h1>
        </div>

        <p>
          Discover carefully crafted journeys designed
          for unforgettable experiences around the world.
        </p>
      </div>

      {/* FILTER TABS */}
      <div className="package-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={
              activeFilter === filter
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* RESULT COUNT */}
      <div className="package-result-info">
        <span>
          {filteredPackages.length}{" "}
          {filteredPackages.length === 1
            ? "Package"
            : "Packages"}{" "}
          Available
        </span>

        <span className="current-filter">
          {activeFilter}
        </span>
      </div>

      {/* PACKAGE GRID */}
      {filteredPackages.length > 0 ? (
        <div className="premium-package-grid">

          {filteredPackages.map((item) => (
            <article
              className="premium-package-card"
              key={item.id}
            >
              {/* IMAGE */}
              <div className="package-image">

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="package-image-overlay"></div>

                <span className="package-category">
                  {item.category}
                </span>

                <span className="package-rating">
                  ★ {item.rating}
                </span>

                <span className="package-number">
                  {String(item.id).padStart(2, "0")}
                </span>

              </div>

              {/* CONTENT */}
              <div className="premium-package-content">

                <div className="package-location">
                  📍 {item.location}
                </div>

                <h2>{item.title}</h2>

                <div className="package-meta">
                  <span>◷ {item.duration}</span>
                  <span>✦ Premium</span>
                </div>

                <div className="package-divider"></div>

                <div className="package-bottom">

                  <div className="package-price">
                    <small>STARTING FROM</small>
                    <strong>{item.price}</strong>
                    <span>per person</span>
                  </div>

                  <Link
                    to={`/package/${item.id}`}
                    className="package-view-btn"
                  >
                    <span>View</span>
                    <b>↗</b>
                  </Link>

                </div>

              </div>
            </article>
          ))}

        </div>
      ) : (
        <div className="no-packages">
          <div>✦</div>

          <h2>No packages found</h2>

          <p>
            We are adding more experiences soon.
          </p>

          <button
            onClick={() => setActiveFilter("All")}
          >
            View All Packages
          </button>
        </div>
      )}

      {/* BOTTOM CTA */}
      <div className="packages-bottom-cta">

        <div>
          <span>
            CAN'T FIND WHAT YOU'RE LOOKING FOR?
          </span>

          <h2>
            Let's create a
            <br />
            <strong>custom journey.</strong>
          </h2>
        </div>

        <Link
          to="/contact"
          className="custom-trip-btn"
        >
          Plan My Trip
          <span>↗</span>
        </Link>

      </div>

    </section>
  );
};

export default Packages;