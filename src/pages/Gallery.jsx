const images = [
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "Tropical Escape",
    place: "Maldives",
  },
  {
    image:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
    title: "Mountain Dreams",
    place: "Switzerland",
  },
  {
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    title: "Into The Wild",
    place: "Nature",
  },
  {
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    title: "Golden Horizons",
    place: "Travel",
  },
  {
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
    title: "Italian Escape",
    place: "Italy",
  },
  {
    image:
      "https://images.unsplash.com/photo-1526772662000-3f88f10405ff",
    title: "Hidden Worlds",
    place: "Adventure",
  },
  {
    image:
      "https://images.unsplash.com/photo-1494783367193-149034c05e8f",
    title: "Ocean Views",
    place: "Beach",
  },
  {
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    title: "Mountain Escape",
    place: "Himalayas",
  },
];

const Gallery = () => {
  return (
    <section className="gallery-page">

      {/* HEADER */}

      <div className="gallery-header">

        <div>
          <span className="gallery-label">
            ✦ TRAVEL MEMORIES
          </span>

          <h1>
            Moments worth
            <br />
            <span>remembering.</span>
          </h1>
        </div>

        <p>
          A collection of places, experiences and little
          moments that make travelling truly unforgettable.
          Get inspired for your next adventure.
        </p>

      </div>

      {/* GALLERY */}

      <div className="gallery-grid">

        {images.map((item, index) => (
          <div
            className={`gallery-item gallery-${index + 1}`}
            key={item.title}
          >

            <img
              src={`${item.image}?auto=format&fit=crop&w=1400&q=90`}
              alt={item.title}
            />

            <div className="gallery-overlay">

              <div>
                <span>{item.place}</span>
                <h2>{item.title}</h2>
              </div>

              <b>
                {String(index + 1).padStart(2, "0")}
              </b>

            </div>

          </div>
        ))}

      </div>

      {/* BOTTOM */}

      <div className="gallery-bottom">
        <span>✦ CAPTURE THE JOURNEY</span>

        <p>
          Every destination has a story.
          <strong> What's yours?</strong>
        </p>
      </div>

    </section>
  );
};

export default Gallery;