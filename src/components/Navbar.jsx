
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const links = [
    ["Home", "#home"],
    ["Brands", "#brands"],
    ["Products", "#products"],
    ["About", "#about"],
    ["Contact", "#contact"],
];

export default function Navbar() {
    const location = useLocation();

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [heroVisible, setHeroVisible] = useState(true);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentY = window.scrollY;
            const hero = document.getElementById("home");

            const heroBottom = hero
                ? hero.getBoundingClientRect().bottom
                : 0;

            const isHeroVisible = hero
                ? heroBottom > 88
                : currentY <= 10;

            setHeroVisible(isHeroVisible);

            if (menuOpen) {
                setScrolled(false);
                lastScrollY = currentY;
                return;
            }

            if (currentY <= 10) {
                setScrolled(false);
            } else if (currentY > lastScrollY + 5) {
                setScrolled(true);
            } else if (currentY < lastScrollY - 5) {
                setScrolled(false);
            }

            lastScrollY = currentY;
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [menuOpen, location.pathname]);

    const handleNavClick = () => {
        setMenuOpen(false);
    };

    return (
        <header
            className={`navbar
                ${heroVisible ? "hero-transparent" : "content-navbar"}
                ${scrolled ? "scrolled" : ""}
                ${menuOpen ? "menu-open" : ""}
            `}
        >
            <div className="container nav-inner">

                <a
                    className="brand-logo"
                    href="/"
                    onClick={handleNavClick}
                >
                    <img
                        className="shop-logo"
                        src="/images/logo2.png"
                        alt="Mushad Construction Logo"
                    />

                    <span className="brand-text">
                        <strong>MUSHAD</strong>
                        <small>CONSTRUCTION &amp; HARDWARE</small>
                    </span>
                </a>

                <nav className={menuOpen
                    ? "nav-links nav-links-open"
                    : "nav-links"
                }>
                    {links.map(([label, href]) => (
                        <a
                            key={label}
                            href={href}
                            onClick={handleNavClick}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                <button
                    className="menu-toggle"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

            </div>
        </header>
    );
}
