import React, { useState } from "react";


const FAQ = () => {
    const [active, setActive] = useState(0);

    const faqs = [
        {
            question: "How can I book a trip with VOYARA?",
            answer: "You can explore our destinations and packages and then contact our travel experts through the Plan My Trip option. Our team will help you create the perfect itinerary."
        },
        {
            question: "Can I customize my travel package?",
            answer: "Yes. We create personalized travel experiences based on your destination, budget, duration, interests and preferred activities."
        },
        {
            question: "Do you provide international holiday packages?",
            answer: "Yes. VOYARA offers carefully planned domestic and international travel experiences for couples, families, groups and solo travelers."
        },
        {
            question: "Can I change my itinerary after booking?",
            answer: "Depending on availability and the booking conditions, changes can usually be requested. Our travel experts will guide you through the available options."
        },
        {
            question: "Do your packages include hotels?",
            answer: "Most of our packages can include accommodation. You can choose from comfortable stays to premium luxury hotels depending on your preferences."
        },
        {
            question: "Do you arrange honeymoon trips?",
            answer: "Yes. We create romantic honeymoon experiences with beautiful stays, private experiences and customized itineraries."
        },
        {
            question: "Do you provide airport transfers?",
            answer: "Airport transfers can be included in selected packages. You can also request private transfers while customizing your trip."
        },
        {
            question: "How can I contact VOYARA?",
            answer: "You can reach us through our Contact page. Our travel team will help you with destinations, packages, bookings and customized travel plans."
        }
    ];

    const toggleFAQ = (index) => {
        setActive(active === index ? null : index);
    };

    return (
        <section className="faq-page">

            {/* HERO */}
            <div className="faq-hero">

                <div className="hero-glow"></div>

                <div className="faq-hero-content">

                    <span className="faq-tag">
                        <i></i> NEED TO KNOW?
                    </span>

                    <h1>
                        Frequently Asked
                        <br />
                        <span>Questions</span>
                    </h1>

                    <p>
                        Everything you need to know before
                        <br />
                        starting your next unforgettable journey.
                    </p>

                </div>

                <div className="hero-circle circle-one"></div>
                <div className="hero-circle circle-two"></div>

            </div>


            {/* FAQ SECTION */}
            <div className="faq-container">

                <div className="section-heading">

                    <div className="heading-label">
                        <span>01</span>
                        <div></div>
                        HELP CENTER
                    </div>

                    <h2>
                        Got Questions?
                        <br />
                        We've Got <span>Answers.</span>
                    </h2>

                    <p>
                        Find quick answers to the most common questions
                        about planning your trip with VOYARA.
                    </p>

                </div>


                {/* FAQ LIST */}
                <div className="faq-list">

                    {faqs.map((faq, index) => (

                        <div
                            className={`faq-item ${
                                active === index ? "active" : ""
                            }`}
                            key={index}
                        >

                            <button
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                            >

                                <div className="faq-number">
                                    {String(index + 1).padStart(2, "0")}
                                </div>

                                <span className="question-text">
                                    {faq.question}
                                </span>

                                <span className="faq-icon">
                                    {active === index ? "−" : "+"}
                                </span>

                            </button>


                            <div
                                className={`faq-answer ${
                                    active === index ? "show" : ""
                                }`}
                            >
                                <p>{faq.answer}</p>
                            </div>

                        </div>

                    ))}

                </div>


                {/* BOTTOM CTA */}
                <div className="faq-bottom">

                    <div className="cta-icon">
                        ✦
                    </div>

                    <div className="cta-content">
                        <span>NEED MORE HELP?</span>

                        <h3>
                            Still have questions?
                        </h3>

                        <p>
                            Our travel experts are ready to help you plan
                            your perfect journey.
                        </p>
                    </div>

                    <a href="/contact" className="faq-cta">
                        Talk To A Travel Expert
                        <span>↗</span>
                    </a>

                </div>

            </div>

        </section>
    );
};

export default FAQ;