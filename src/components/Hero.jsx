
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
            {/* BACKGROUND SLIDER */}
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
                        <div className="hero-slide" key={`${slide.src}-${index}`}>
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

            {/* IMAGE OVERLAY */}
            <div className="hero-overlay" aria-hidden="true" />

            {/* LEFT SIDE HERO CONTENT */}
            <div className="hero-content">
                <h1 className="hero-heading">
                    Building Beyond
                    <br />
                    Expectations
                </h1>

                <div className="hero-buttons">
                    <a href="#products" className="btn btn-primary">
                        Explore Products
                        <ArrowRight size={18} aria-hidden="true" />
                    </a>

                    <a href="#contact" className="btn btn-secondary">
                        <Phone size={17} aria-hidden="true" />
                        Contact Us
                    </a>
                </div>
            </div>

            {/* SLIDER DOTS */}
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
                        aria-pressed={index === currentSlide % slides.length}
                    />
                ))}
            </div>
        </section>
    );
}
