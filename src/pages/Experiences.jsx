import React from "react";


const Experiences = () => {
    const experiences = [
        {
            icon: "🏔️",
            title: "Mountain Adventures",
            text: "Explore breathtaking mountains, peaceful valleys and unforgettable trekking experiences."
        },
        {
            icon: "🏖️",
            title: "Beach Escapes",
            text: "Relax on beautiful beaches and enjoy crystal-clear waters, sunsets and luxury stays."
        },
        {
            icon: "🏕️",
            title: "Wild Camping",
            text: "Experience nature closely with exciting camping adventures under the stars."
        },
        {
            icon: "🕌",
            title: "Cultural Journeys",
            text: "Discover historic places, local traditions, food and rich cultural experiences."
        },
        {
            icon: "🍽️",
            title: "Food Experiences",
            text: "Taste authentic local cuisines and discover the flavors that define every destination."
        },
        {
            icon: "🚁",
            title: "Luxury Experiences",
            text: "Enjoy premium hotels, private tours, helicopter rides and exclusive experiences."
        }
    ];

    return (
        <section className="experiences-page">

            <div className="experience-hero">
                <div>
                    <span>TRAVEL BEYOND ORDINARY</span>
                    <h1>Unforgettable <strong>Experiences</strong></h1>
                    <p>
                        Travel is not just about places. It's about the moments,
                        stories and memories you collect along the way.
                    </p>
                </div>
            </div>

            <div className="experience-container">

                <div className="section-heading">
                    <span>EXPLORE WITH VOYARA</span>
                    <h2>Choose Your <strong>Experience</strong></h2>
                    <p>
                        From peaceful escapes to thrilling adventures,
                        create a journey that feels uniquely yours.
                    </p>
                </div>

                <div className="experience-grid">
                    {experiences.map((item, index) => (
                        <div className="experience-card" key={index}>
                            <div className="experience-icon">
                                {item.icon}
                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.text}</p>

                            <button>
                                Explore Experience →
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Experiences;