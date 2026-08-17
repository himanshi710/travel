const posts = [
  {
    title: "10 Places You Must Visit in India",
    category: "TRAVEL GUIDE",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245",
  },
  {
    title: "How to Plan Your Perfect Honeymoon",
    category: "HONEYMOON",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7",
  },
  {
    title: "Best International Destinations",
    category: "INTERNATIONAL",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
];

const Blog = () => {
  return (
    <section className="page-section">

      <div className="page-heading">
        <p>TRAVEL STORIES & TIPS</p>
        <h1>
          Travel <span>Journal</span>
        </h1>
      </div>

      <div className="blog-grid">

        {posts.map((post) => (
          <article className="blog-card" key={post.title}>

            <img
              src={`${post.image}?auto=format&fit=crop&w=1000&q=80`}
              alt={post.title}
            />

            <div className="blog-content">

              <small>{post.category}</small>

              <h2>{post.title}</h2>

              <p>
                Discover useful travel tips, beautiful
                destinations and inspiration for your
                next adventure.
              </p>

              <button>Read Article →</button>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
};

export default Blog;