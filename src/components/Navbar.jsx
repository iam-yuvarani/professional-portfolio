import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {

        const handleScroll = () => {

            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (

        <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

            {/* LOGO */}

            <div className="navbar-logo">
                YUVARANI
            </div>


            {/* DESKTOP + MOBILE MENU */}

            <div className={`navbar-links ${menuOpen ? "menu-open" : ""}`}>

                <a href="#home" onClick={closeMenu}>
                    HOME
                </a>

                <a href="#about" onClick={closeMenu}>
                    ABOUT
                </a>

                <a href="#skill" onClick={closeMenu}>
                    SKILL
                </a>

                <a href="#projects" onClick={closeMenu}>
                    PROJECTS
                </a>

                <a href="#contact" onClick={closeMenu}>
                    CONTACT
                </a>

            </div>


            {/* MOBILE TOGGLE */}

            <button
                className="navbar-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                {menuOpen ? "✕" : "☰"}
            </button>

        </nav>

    );
}

export default Navbar;