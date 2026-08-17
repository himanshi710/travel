import { Link } from "react-router-dom";

const offers = [
  {
    id: 1,
    tag: "SUMMER SPECIAL",
    title: "Summer Escape",
    discount: "30% OFF",
    text: "Turn your summer into an unforgettable adventure with beaches, sunshine and luxurious stays.",
    destination: "Goa • Bali • Maldives",
    duration: "4–7 Days",
    price: "₹24,999",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
  },

  {
    id: 2,
    tag: "COUPLES SPECIAL",
    title: "Honeymoon Escape",
    discount: "SAVE ₹15,000",
    text: "Celebrate your new beginning with romantic stays, beautiful sunsets and unforgettable experiences.",
    destination: "Bali • Maldives • Paris",
    duration: "5–8 Days",
    price: "₹74,999",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=90",
  },

  {
    id: 3,
    tag: "FAMILY SPECIAL",
    title: "Family Holiday",
    discount: "25% OFF",
    text: "Create beautiful memories together with comfortable stays, exciting activities and family-friendly experiences.",
    destination: "Kerala • Rajasthan • Dubai",
    duration: "5–7 Days",
    price: "₹36,999",
    image:
      "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=1200&q=90",
  },

  {
    id: 4,
    tag: "LUXURY DEAL",
    title: "Luxury Getaway",
    discount: "SAVE ₹20,000",
    text: "Experience premium hotels, private experiences and world-class destinations crafted for luxury travellers.",
    destination: "Dubai • Switzerland • Paris",
    duration: "6–10 Days",
    price: "₹99,999",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=90",
  },

  {
    id: 5,
    tag: "WEEKEND DEAL",
    title: "Quick Escape",
    discount: "20% OFF",
    text: "Need a break? Enjoy a short and refreshing escape designed for your perfect weekend.",
    destination: "Goa • Manali • Kerala",
    duration: "3–4 Days",
    price: "₹19,999",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=90",
  },

  {
    id: 6,
    tag: "ADVENTURE DEAL",
    title: "Adventure Trails",
    discount: "UP TO 25% OFF",
    text: "Explore mountains, exciting activities and breathtaking landscapes with our adventure collection.",
    destination: "Manali • Kashmir • Ladakh",
    duration: "5–8 Days",
    price: "₹29,999",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=90",
  },
];

const Offers = () => {
  return (
    <section className="offers-page">

      {/* HEADER */}

      <div className="offers-header">

        <div>
          <span className="offers-label">
            ✦ LIMITED TIME DEALS
          </span>

          <h1>
            Travel more.
            <br />
            <span>Spend less.</span>
          </h1>
        </div>

        <p>
          Discover handpicked travel offers created for
          unforgettable escapes. From romantic getaways
          to family adventures, find your perfect journey
          at an exceptional price.
        </p>

      </div>

      {/* OFFER GRID */}

      <div className="offers-grid">

        {offers.map((offer) => (
          <article
            className="offer-card"
            key={offer.id}
          >

            {/* IMAGE */}

            <div className="offer-image">

              <img
                src={offer.image}
                alt={offer.title}
              />

              <div className="offer-overlay"></div>

              <span className="offer-tag">
                {offer.tag}
              </span>

              <span className="offer-discount">
                {offer.discount}
              </span>

            </div>

            {/* CONTENT */}

            <div className="offer-content">

              <div className="offer-location">
                ✦ {offer.destination}
              </div>

              <h2>{offer.title}</h2>

              <p>{offer.text}</p>

              <div className="offer-details">

                <span>
                  ◷ {offer.duration}
                </span>

                <span>
                  ✦ Premium Stay
                </span>

              </div>

              <div className="offer-bottom">

                <div className="offer-price">
                  <small>STARTING FROM</small>
                  <strong>{offer.price}</strong>
                  <span>per person</span>
                </div>

                <Link
                  to="/packages"
                  className="offer-btn"
                >
                  Explore
                  <span>↗</span>
                </Link>

              </div>

            </div>

          </article>
        ))}

      </div>

      {/* BOTTOM CTA */}

      <div className="offers-cta">

        <div>
          <span>YOUR DREAM TRIP IS WAITING</span>

          <h2>
            Find your perfect
            <strong> escape.</strong>
          </h2>
        </div>

        <Link
          to="/contact"
          className="offers-cta-btn"
        >
          Plan My Trip
          <span>↗</span>
        </Link>

      </div>

    </section>
  );
};

export default Offers;