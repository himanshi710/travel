import React from "react";


const Testimonials = () => {

    const testimonials = [
        {
            name: "Ananya Sharma",
            place: "Mumbai, India",
            text: "VOYARA made our honeymoon absolutely magical. Every detail was perfectly planned and the hotels were amazing.",
            rating: 5,
            trip: "Maldives Escape"
        },
        {
            name: "Rahul Mehta",
            place: "Delhi, India",
            text: "From booking to the final day, everything was smooth. The team understood exactly what kind of trip we wanted.",
            rating: 5,
            trip: "Dubai Adventure"
        },
        {
            name: "Priya & Arjun",
            place: "Bangalore, India",
            text: "Our family trip was unforgettable. Beautiful destinations, excellent planning and amazing support throughout.",
            rating: 5,
            trip: "Swiss Family Tour"
        },
        {
            name: "Karan Verma",
            place: "Pune, India",
            text: "One of the best travel experiences I've ever had. VOYARA truly knows how to create memorable journeys.",
            rating: 5,
            trip: "Bali Getaway"
        },
        {
            name: "Sneha Kapoor",
            place: "Jaipur, India",
            text: "The personalized itinerary was exactly what we needed. Everything felt premium and effortless.",
            rating: 5,
            trip: "Paris Experience"
        },
        {
            name: "Amit Joshi",
            place: "Indore, India",
            text: "Amazing service and wonderful destinations. I would definitely recommend VOYARA to every traveler.",
            rating: 5,
            trip: "Thailand Escape"
        }
    ];

    return (
        <section className="testimonials-page">

            {/* Decorative Background */}
            <div className="testimonial-glow glow-one"></div>
            <div className="testimonial-glow glow-two"></div>

            {/* HERO */}
            <div className="testimonial-hero">

                <div className="hero-badge">
                    <span></span>
                    REAL STORIES • REAL JOURNEYS
                    <span></span>
                </div>

                <h1>
                    Loved By
                    <strong> Travelers</strong>
                </h1>

                <p>
                    Thousands of travelers have trusted VOYARA
                    to turn their travel dreams into unforgettable memories.
                </p>

                <div className="hero-stats">

                    <div>
                        <strong>10K+</strong>
                        <span>Happy Travelers</span>
                    </div>

                    <div>
                        <strong>4.9</strong>
                        <span>Average Rating</span>
                    </div>

                    <div>
                        <strong>50+</strong>
                        <span>Destinations</span>
                    </div>

                </div>

            </div>

            {/* TESTIMONIAL SECTION */}
            <div className="testimonial-container">

                <div className="section-heading">

                    <span>TRAVELER STORIES</span>

                    <h2>
                        What Our Travelers
                        <strong> Say</strong>
                    </h2>

                    <p>
                        Real experiences from people who explored
                        the world with VOYARA.
                    </p>

                </div>

                <div className="testimonial-grid">

                    {testimonials.map((item, index) => (

                        <div
                            className="testimonial-card"
                            key={index}
                        >

                            {/* Card Number */}
                            <div className="card-number">
                                0{index + 1}
                            </div>

                            {/* Quote */}
                            <div className="quote">
                                “
                            </div>

                            {/* Rating */}
                            <div className="rating">
                                {[...Array(item.rating)].map((_, i) => (
                                    <span key={i}>★</span>
                                ))}
                            </div>

                            {/* Review */}
                            <p className="review-text">
                                {item.text}
                            </p>

                            {/* Trip */}
                            <div className="trip-name">
                                ✦ {item.trip}
                            </div>

                            {/* Traveler */}
                            <div className="traveler">

                                <div className="avatar">
                                    {item.name.charAt(0)}
                                </div>

                                <div className="traveler-info">
                                    <h4>{item.name}</h4>
                                    <span>{item.place}</span>
                                </div>

                                <div className="verified">
                                    ✓
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

                {/* Bottom CTA */}
                <div className="testimonial-cta">

                    <div>
                        <span>YOUR STORY COULD BE NEXT</span>

                        <h3>
                            Ready to create your
                            <strong> own journey?</strong>
                        </h3>
                    </div>

                    <a href="/contact">
                        Plan My Trip
                        <span>→</span>
                    </a>

                </div>

            </div>

        </section>
    );
};

export default Testimonials;