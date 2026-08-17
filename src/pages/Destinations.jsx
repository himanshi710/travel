import { Link } from "react-router-dom";

const destinations = [
    {
        id: "01",
        name: "Goa",
        country: "India",
        text: "Beaches, nightlife & tropical escapes",
        image:
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "02",
        name: "Kashmir",
        country: "India",
        text: "Mountains, lakes & unforgettable views",
        image:
            "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "03",
        name: "Kerala",
        country: "India",
        text: "Backwaters, beaches & lush greenery",
        image:
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "04",
        name: "Dubai",
        country: "International",
        text: "Luxury, shopping & desert adventures",
        image:
            "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "05",
        name: "Bali",
        country: "International",
        text: "Island life, temples & tropical beauty",
        image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "06",
        name: "Maldives",
        country: "International",
        text: "Luxury resorts & crystal-clear waters",
        image:
            "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "07",
        name: "Rajasthan",
        country: "India",
        text: "Royal palaces, forts & desert adventures",
        image:
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "08",
        name: "Manali",
        country: "India",
        text: "Snowy mountains, valleys & adventure",
        image:
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "09",
        name: "Andaman",
        country: "India",
        text: "Island beaches, coral reefs & sunshine",
        image:
            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "10",
        name: "Ladakh",
        country: "India",
        text: "High mountains, monasteries & open roads",
        image:
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "11",
        name: "Singapore",
        country: "International",
        text: "Modern city, gardens & unforgettable nights",
        image:
            "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "12",
        name: "Thailand",
        country: "International",
        text: "Tropical islands, culture & vibrant cities",
        image:
            "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "13",
        name: "Switzerland",
        country: "International",
        text: "Alpine villages, lakes & breathtaking scenery",
        image:
            "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "14",
        name: "Paris",
        country: "International",
        text: "Romance, art, fashion & iconic landmarks",
        image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "15",
        name: "London",
        country: "International",
        text: "Historic landmarks, culture & city life",
        image:
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "16",
        name: "Santorini",
        country: "International",
        text: "White villages, blue seas & sunsets",
        image:
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "17",
        name: "New York",
        country: "International",
        text: "Skylines, entertainment & endless experiences",
        image:
            "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "18",
        name: "Australia",
        country: "International",
        text: "Beaches, wildlife & extraordinary landscapes",
        image:
            "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "19",
        name: "Mauritius",
        country: "International",
        text: "Turquoise waters, beaches & island luxury",
        image:
            "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1400&q=90",
    },
    {
        id: "20",
        name: "Vietnam",
        country: "International",
        text: "Ancient cities, mountains & coastal beauty",
        image:
            "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=90",
    },
];

const Destinations = () => {
    return (
        <section className="destinations-page">

            {/* HEADER */}
            <div className="destinations-header">

                <div>
                    <span className="destinations-label">
                        ✦ EXPLORE THE WORLD
                    </span>

                    <h1>
                        Places that
                        <br />
                        <span>stay with you.</span>
                    </h1>
                </div>

                <p className="destinations-intro">
                    From hidden beaches and majestic mountains to vibrant cities
                    and peaceful escapes, discover extraordinary destinations
                    thoughtfully selected to turn every journey into a collection
                    of unforgettable moments, beautiful memories, and stories
                    worth telling.
                </p>

            </div>

            {/* DESTINATION CARDS */}
            <div className="luxury-destination-grid">

                {destinations.map((item) => (
                    <Link
                        to="/packages"
                        className="luxury-destination-card"
                        key={item.name}
                    >

                        <img
                            src={item.image}
                            alt={item.name}
                        />

                        <div className="destination-overlay"></div>

                        <div className="destination-number">
                            {item.id}
                        </div>

                        <div className="destination-top">
                            <span>{item.country}</span>

                            <span className="destination-arrow">
                                ↗
                            </span>
                        </div>

                        <div className="luxury-destination-content">

                            <p>{item.text}</p>

                            <h2>{item.name}</h2>

                            <div className="destination-line"></div>

                            <span className="discover-text">
                                DISCOVER DESTINATION
                            </span>

                        </div>

                    </Link>
                ))}

            </div>

            {/* BOTTOM CTA */}
            <div className="destination-bottom">

                <div>
                    <span>YOUR JOURNEY STARTS HERE</span>

                    <h2>
                        Can't find your
                        <br />
                        <strong>dream destination?</strong>
                    </h2>
                </div>

                <Link to="/contact" className="destination-cta">
                    <span>Plan A Custom Trip</span>
                    <b>↗</b>
                </Link>

            </div>

        </section>
    );
};

export default Destinations;