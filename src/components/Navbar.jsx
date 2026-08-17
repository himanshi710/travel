import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Outside click par dropdown close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsMoreOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Page change ke baad dropdown close
    const handleMenuClick = () => {
        setIsMoreOpen(false);
    };

    return (
        <header className="navbar">
            <div className="nav-container">

                {/* Logo */}
                <NavLink to="/" className="logo">
                    <div className="logo">
                        VOY<span>ARA</span>
                    </div>
                </NavLink>

                {/* Main Navigation */}
                <nav className="nav-links">

                    <NavLink to="/">Home</NavLink>

                    <NavLink to="/destinations">
                        Destinations
                    </NavLink>

                    <NavLink to="/packages">
                        Packages
                    </NavLink>

                    <NavLink to="/experiences">
                        Experiences
                    </NavLink>

                    <NavLink to="/offers">
                        Offers
                    </NavLink>

                    <NavLink to="/gallery">
                        Gallery
                    </NavLink>

                    {/* More Dropdown */}
                    <div
                        className="nav-dropdown"
                        ref={dropdownRef}
                    >
                        <button
                            type="button"
                            className="more-menu"
                            onClick={() =>
                                setIsMoreOpen(!isMoreOpen)
                            }
                        >
                            More
                            <span
                                className={
                                    isMoreOpen
                                        ? "arrow rotate"
                                        : "arrow"
                                }
                            >
                                ▾
                            </span>
                        </button>

                        {isMoreOpen && (
                            <div className="dropdown-menu">

                                <NavLink
                                    to="/journal"
                                    onClick={handleMenuClick}
                                >
                                    Journal
                                </NavLink>

                                <NavLink
                                    to="/testimonials"
                                    onClick={handleMenuClick}
                                >
                                    Testimonials
                                </NavLink>

                                <NavLink
                                    to="/about"
                                    onClick={handleMenuClick}
                                >
                                    About Us
                                </NavLink>

                                <NavLink
                                    to="/faq"
                                    onClick={handleMenuClick}
                                >
                                    FAQ
                                </NavLink>

                                <NavLink
                                    to="/contact"
                                    onClick={handleMenuClick}
                                >
                                    Contact
                                </NavLink>

                            </div>
                        )}
                    </div>

                </nav>

                {/* CTA */}
                <NavLink
                    to="/contact"
                    className="nav-btn"
                >
                    Plan My Trip
                </NavLink>

            </div>
        </header>
    );
};

export default Navbar;