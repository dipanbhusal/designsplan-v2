import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const navLinks = [
  { label: "Residential", path: "/residential" },
  { label: "Commercial", path: "/commercial" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const Index = () => {
  useSEO({
    title: "DesignsPlan — Architecture & Design Studio",
    description:
      "Design drawings for buildings and retail spaces. Thoughtful, minimalist architecture shaped with precision since 2006.",
    path: "/",
  });

  return (
    <div className="min-h-screen w-full bg-purple-100 text-purple-950 flex flex-col justify-between selection:bg-purple-950 selection:text-purple-50">
      {/* Header — Apple-style frosted bar */}
      <header className="sticky top-0 z-20 w-full bg-purple-100/80 backdrop-blur-xl border-b border-purple-950/10">
        <div className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-2xl font-normal tracking-wide text-purple-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 rounded-sm"
          >
            DesignsPlan
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs tracking-architectural uppercase text-purple-950/70 hover:text-purple-950 transition-colors duration-200 font-body py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 rounded-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-purple-950 text-purple-50 px-5 h-9 text-xs tracking-architectural uppercase font-body hover:bg-purple-900 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 focus-visible:ring-offset-2 focus-visible:ring-offset-purple-100"
          >
            Inquire
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24 flex flex-col items-center justify-center">
        {/* Hero — Apple editorial restraint */}
        <section className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/60 backdrop-blur-md border border-purple-950/10 px-4 py-1.5 text-[11px] tracking-architectural uppercase text-purple-950/75 font-body mb-8">
            Architecture & Design Studio · Est. 2006
          </span>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-normal text-purple-950 tracking-tight text-balance leading-[0.96] mb-6">
            DesignsPlan
          </h1>

          <p className="text-base sm:text-lg text-purple-950/75 font-body max-w-xl leading-relaxed text-balance mb-10">
            Design drawings for buildings and retail spaces. Thoughtful,
            minimalist architecture shaped with precision since 2006.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/residential"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-purple-950 text-purple-50 px-7 min-h-[44px] text-xs tracking-architectural uppercase font-body hover:bg-purple-900 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 focus-visible:ring-offset-2 focus-visible:ring-offset-purple-100"
            >
              Explore Work
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white/65 backdrop-blur-md border border-purple-950/15 text-purple-950 px-7 min-h-[44px] text-xs tracking-architectural uppercase font-body hover:bg-white/90 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 focus-visible:ring-offset-2 focus-visible:ring-offset-purple-100"
            >
              Start a Project
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-purple-950/10 bg-purple-100/60">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-950/65 font-body">
          <p>Est. 2006 — Residential & Commercial Design</p>
          <nav aria-label="Footer" className="flex md:hidden items-center gap-5 flex-wrap justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="uppercase tracking-architectural hover:text-purple-950 transition-colors py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="hidden sm:block uppercase tracking-architectural">DesignsPlan</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
