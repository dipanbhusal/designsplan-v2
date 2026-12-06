import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border mt-24">
    <div className="page-container py-16">
      <p className="text-sm text-muted-foreground max-w-md leading-relaxed mb-10">
        Design drawings for buildings and retail spaces. Experience since 2006.
      </p>

      <div className="flex flex-col sm:flex-row sm:items-start gap-10 sm:gap-20 mb-12">
        <div>
          <h4 className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body">
            Contact
          </h4>
          <div className="space-y-2 text-sm">
            <a href="mailto:dipan@designsplan.com" className="block hover:text-primary transition-colors">
              dipan@designsplan.com
            </a>
            <a href="tel:+12404056172" className="block hover:text-primary transition-colors">
              +1 (240) 405-6172
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body">
            Services
          </h4>
          <div className="space-y-2 text-sm">
            <Link to="/residential" className="block hover:text-primary transition-colors">Residential Design</Link>
            <Link to="/commercial" className="block hover:text-primary transition-colors">Commercial Design</Link>
          </div>
        </div>

        <div>
          <h4 className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body">
            Studio
          </h4>
          <div className="space-y-2 text-sm">
            <Link to="/about" className="block hover:text-primary transition-colors">About</Link>
            <Link to="/blog" className="block hover:text-primary transition-colors">Blog</Link>
            <Link to="/work-with-us" className="block hover:text-primary transition-colors">Work with Us</Link>
            <Link to="/contact" className="block hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <p className="text-xs text-muted-foreground">
          DesignsPlan © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
