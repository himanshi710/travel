import React from "react";


const Journal = () => {

    const blogs = [
        {
            image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
            category: "TRAVEL GUIDE",
            title: "10 Beautiful Places You Must Visit in Europe",
            date: "August 12, 2026"
        },
        {
            image: "https://images.unsplash.com/photo-1528181304800-259b08848526",
            category: "ADVENTURE",
            title: "The Ultimate Guide to Exploring Thailand",
            date: "August 08, 2026"
        },
        {
            image: "https://images.unsplash.com/photo-1548013146-72479768bada",
            category: "CULTURE",
            title: "Discover the Magic of Incredible India",
            date: "August 02, 2026"
        },
        {
            image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
            category: "NATURE",
            title: "Hidden Destinations for Your Next Escape",
            date: "July 28, 2026"
        },
        {
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            category: "LIFESTYLE",
            title: "How to Plan the Perfect Weekend Getaway",
            date: "July 22, 2026"
        },
        {
            image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
            category: "TRAVEL TIPS",
            title: "Travel Smarter With These Simple Tips",
            date: "July 15, 2026"
        }
    ];

    return (
        <section className="journal-page">

            {/* HERO */}
            <div className="journal-hero">

                <div className="journal-glow"></div>

                <div className="journal-circle journal-circle-one"></div>
                <div className="journal-circle journal-circle-two"></div>

                <div className="journal-hero-content">

                    <span className="journal-tag">
                        <i></i>
                        VOYARA TRAVEL STORIES
                    </span>

                    <h1>
                        Travel <strong>Journal</strong>
                    </h1>

                    <p>
                        Inspiration, guides and stories to help you discover
                        <br />
                        the world in a whole new way.
                    </p>

                </div>

            </div>


            {/* JOURNAL CONTENT */}
            <div className="journal-container">

                <div className="journal-heading">

                    <div className="journal-label">
                        <span>01</span>
                        <div></div>
                        OUR STORIES
                    </div>

                    <h2>
                        Stories From The
                        <strong> Road</strong>
                    </h2>

                    <p>
                        Explore travel inspiration, destination guides,
                        hidden gems and unforgettable experiences curated
                        by VOYARA.
                    </p>

                </div>


                {/* BLOG GRID */}
                <div className="blog-grid">

                    {blogs.map((blog, index) => (

                        <article
                            className="blog-card"
                            key={index}
                        >

                            {/* IMAGE */}
                            <div className="blog-image">

                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                />

                                <div className="image-overlay"></div>

                                <span className="blog-category">
                                    {blog.category}
                                </span>

                                <span className="blog-number">
                                    0{index + 1}
                                </span>

                            </div>


                            {/* CONTENT */}
                            <div className="blog-content">

                                <div className="blog-meta">
                                    <span></span>
                                    {blog.date}
                                </div>

                                <h3>
                                    {blog.title}
                                </h3>

                                <p>
                                    Discover inspiring travel ideas,
                                    hidden gems and unforgettable journeys.
                                </p>

                                <button className="read-story">
                                    <span>Read Story</span>
                                    <b>↗</b>
                                </button>

                            </div>

                        </article>

                    ))}

                </div>


                {/* BOTTOM */}
                <div className="journal-bottom">

                    <span>THE WORLD IS WAITING</span>

                    <h3>
                        Your next story
                        <strong> starts here.</strong>
                    </h3>

                    <a href="/contact">
                        Plan My Journey
                        <span>↗</span>
                    </a>

                </div>

            </div>

        </section>
    );
};

export default Journal;