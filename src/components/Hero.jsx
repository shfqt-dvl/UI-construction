
import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import "./Hero.css";

const slides = [
    {
        src: "/hero/5-Types-of-Construction-1.webp",
        alt: "Construction site and building materials",
    },
    {
        src: "/hero/construction-worker-truss-installation-1-scaled.jpg",
        alt: "Construction worker installing a truss",
    },
    {
        src: "/hero/blog64_7665e15153.jpg",
        alt: "Building construction project",
    },
    {
        src: "/hero/Vasuki_Does-Cement-Expire_Blog_001_v001_20260317_DP-3.webp",
        alt: "Cement and construction materials",
    },
    {
        src: "/hero/Building-Materials-List-860x484.webp",
        alt: "Building materials",
    },
    {
        src: "/hero/istockphoto-1386874208-612x612.jpg",
        alt: "Construction industry",
    },
];

const allSlides = [...slides, slides[0]];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [transitionEnabled, setTransitionEnabled] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((current) =>
                current >= slides.length ? current : current + 1
            );
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const handleTransitionEnd = (event) => {
        if (
            event.target !== event.currentTarget ||
            event.propertyName !== "transform"
        ) {
            return;
        }

        if (currentSlide === slides.length) {
            setTransitionEnabled(false);
            setCurrentSlide(0);

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setTransitionEnabled(true);
                });
            });
        }
    };

    const showSlide = (index) => {
        setTransitionEnabled(true);
        setCurrentSlide(index);
    };

    return (
        <section
            className="hero"
            data-aos="fade"
            id="home"
            aria-label="Mushad Construction and Hardware Store"
        >
            {/* BACKGROUND IMAGE SLIDER */}
            <div className="hero-background" aria-hidden="true">
                <div
                    className={`hero-slider-track ${transitionEnabled ? "slider-animated" : "slider-reset"
                        }`}
                    onTransitionEnd={handleTransitionEnd}
                    style={{
                        transform: `translateX(-${currentSlide * (100 / allSlides.length)
                            }%)`,
                    }}
                >
                    {allSlides.map((slide, index) => (
                        <div
                            className="hero-slide"
                            key={`${slide.src}-${index}`}
                        >
                            <img
                                src={slide.src}
                                alt=""
                                loading={index === 0 ? "eager" : "lazy"}
                                fetchPriority={index === 0 ? "high" : "auto"}
                                decoding="async"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* DARK IMAGE OVERLAY */}
            <div className="hero-overlay" aria-hidden="true" />

            {/* MAIN HERO CONTAINER */}
            <div className="hero-container">

                {/* TOP CONTENT: LEFT + RIGHT */}
                <div className="hero-main">

                    {/* LEFT SIDE: MAIN HEADING */}
                    <div className="hero-left">
                        <span className="hero-eyebrow">
                            MUSHAD CONSTRUCTION
                        </span>

                        <h1 className="hero-heading">
                            <span>Building</span>
                            <span>Beyond</span>
                            <span>Expectations.</span>
                        </h1>
                    </div>

                    {/* RIGHT SIDE: BUSINESS INFORMATION */}
                    <div className="hero-right">

                        <div className="hero-project-info">
                            <span className="hero-info-label">
                                BUILT WITH PURPOSE · MADE TO LAST
                            </span>

                            <h2 className="hero-subheading">
                                CONSTRUCTION · MATERIALS · SOLUTIONS
                            </h2>
                        </div>

                        <p className="hero-description">
                            From quality building materials to dependable
                            construction solutions, we bring strength,
                            precision and reliability to every project.
                        </p>

                        {/* CALL TO ACTION BUTTONS */}
                        <div className="hero-buttons">
                            <a
                                href="#products"
                                className="hero-btn hero-btn-primary"
                            >
                                <span>Explore Our Solutions</span>
                                <ArrowRight
                                    size={18}
                                    aria-hidden="true"
                                />
                            </a>

                            <a
                                href="#contact"
                                className="hero-btn hero-btn-secondary"
                            >
                                <Phone size={17} aria-hidden="true" />
                                <span>Get In Touch</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* BOTTOM BUSINESS HIGHLIGHTS */}
                <div className="hero-stats">

                    <div className="hero-stat">
                        <span className="hero-stat-value">100+</span>
                        <span className="hero-stat-label">
                            Quality Products
                        </span>
                    </div>

                    <div className="hero-stat">
                        <span className="hero-stat-value">Multiple</span>
                        <span className="hero-stat-label">
                            Building Solutions
                        </span>
                    </div>

                    <div className="hero-stat">
                        <span className="hero-stat-value">Reliable</span>
                        <span className="hero-stat-label">
                            Material Supply
                        </span>
                    </div>

                    <div className="hero-stat">
                        <span className="hero-stat-value">Quality</span>
                        <span className="hero-stat-label">
                            At Every Step
                        </span>
                    </div>

                </div>
            </div>

            {/* SLIDER NAVIGATION DOTS */}
            <div className="hero-slider-dots" aria-label="Hero image navigation">
                {slides.map((slide, index) => (
                    <button
                        key={slide.src}
                        type="button"
                        className={
                            index === currentSlide % slides.length
                                ? "hero-slider-dot active"
                                : "hero-slider-dot"
                        }
                        onClick={() => showSlide(index)}
                        aria-label={`Show construction image ${index + 1}`}
                        aria-pressed={
                            index === currentSlide % slides.length
                        }
                    />
                ))}
            </div>
        </section>
    );
}
