import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { src: "https://designsplan.com/commercial/swadesh1.jpg", label: "Swadesh — Commercial" },
  { src: "https://designsplan.com/sunroom1.jpg", label: "Sunroom — Residential" },
  { src: "https://designsplan.com/commercial/ledo1.jpg", label: "Ledo — Commercial" },
  { src: "https://designsplan.com/commercial/carter.jpg", label: "Carter — Commercial" },
  { src: "https://designsplan.com/sunroom2.jpg", label: "Sunroom — Residential" },
];

const navLinks = [
  { label: "Residential", path: "/residential" },
  { label: "Commercial", path: "/commercial" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const Index = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="h-screen w-screen overflow-hidden relative bg-foreground">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-all duration-700 ease-out"
          style={{
            opacity: i === current ? 1 : 0,
            transform: i === current ? "scale(1)" : "scale(1.04)",
          }}
        >
          <img
            src={slide.src}
            alt={slide.label}
            className="w-full h-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>
      ))}

      {/* Header — logo only */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-12 h-20">
        <Link to="/" className="font-display text-2xl font-normal tracking-wide text-primary-foreground">
          DesignsPlan
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-xs tracking-architectural uppercase text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-body font-normal"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Center content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
        <p className="text-xs tracking-architectural uppercase text-primary-foreground/60 mb-4 font-body">
          Architecture & Design Studio
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-normal text-primary-foreground leading-[0.95] mb-6" style={{ lineHeight: '0.95' }}>
          DesignsPlan
        </h1>
        <p className="text-sm sm:text-base text-primary-foreground/70 font-body max-w-md leading-relaxed mb-10">
          Design drawings for buildings and retail spaces. Experience since 2006.
        </p>
        <div className="flex gap-4">
          <Link
            to="/residential"
            className="text-xs tracking-architectural uppercase font-body border border-primary-foreground/40 text-primary-foreground px-6 py-3 hover:bg-primary-foreground/10 transition-all duration-300 active:scale-[0.97]"
          >
            Our Work
          </Link>
          <Link
            to="/contact"
            className="text-xs tracking-architectural uppercase font-body bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground px-6 py-3 hover:bg-primary-foreground/20 transition-all duration-300 active:scale-[0.97]"
          >
            Contact
          </Link>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-12">
        <p className="text-xs text-primary-foreground/50 font-body tracking-wide">
          {slides[current].label}
        </p>
        <div className="flex items-center gap-4">
          <div className="flex gap-2 mr-4">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-8 h-0.5 transition-all duration-500 ${i === current ? "bg-primary-foreground" : "bg-primary-foreground/30"}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={prev} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors active:scale-[0.95]" aria-label="Previous">
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>
          <button onClick={next} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors active:scale-[0.95]" aria-label="Next">
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;
