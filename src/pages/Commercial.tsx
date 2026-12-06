import { useState } from "react";
import Layout from "@/components/Layout";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  { src: "https://designsplan.com/commercial/swadesh1.jpg", caption: "Swadesh" },
  { src: "https://designsplan.com/commercial/2.jpg", caption: "Commercial Project" },
  { src: "https://designsplan.com/commercial/3.jpg", caption: "Commercial Project" },
  { src: "https://designsplan.com/commercial/ledo1.jpg", caption: "Ledo Pizza" },
  { src: "https://designsplan.com/commercial/5.jpg", caption: "Commercial Project" },
  { src: "https://designsplan.com/commercial/4.jpg", caption: "Commercial Project" },
  { src: "https://designsplan.com/commercial/6.jpg", caption: "Commercial Project" },
  { src: "https://designsplan.com/commercial/carter.jpg", caption: "Carter's" },
];

const Commercial = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <Layout>
      <div className="page-container py-24">
        <p className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body">
          Services
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-normal mb-6" style={{ lineHeight: '1.1' }}>
          Commercial Design
        </h1>
        <div className="section-divider" />
        <p className="text-base text-muted-foreground max-w-2xl leading-relaxed mb-16">
          Design and drawings essential for successful completion of building projects. Our commercial project design sets are tailored to work with Mechanical, Electrical and Plumbing engineers.
        </p>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {projects.map((project, i) => (
            <div
              key={i}
              className="break-inside-avoid group cursor-pointer"
              onClick={() => setLightbox(i)}
            >
              <div className="overflow-hidden bg-muted">
                <img
                  src={project.src}
                  alt={project.caption}
                  className="w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2 font-body">
                {project.caption}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-primary-foreground/70 hover:text-primary-foreground transition-colors z-10">
            <X size={24} strokeWidth={1.5} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + projects.length) % projects.length); }}
            className="absolute left-6 text-primary-foreground/50 hover:text-primary-foreground transition-colors"
          >
            <ChevronLeft size={32} strokeWidth={1} />
          </button>
          <img
            src={projects[lightbox].src}
            alt={projects[lightbox].caption}
            className="max-h-[85vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % projects.length); }}
            className="absolute right-6 text-primary-foreground/50 hover:text-primary-foreground transition-colors"
          >
            <ChevronRight size={32} strokeWidth={1} />
          </button>
          <p className="absolute bottom-6 text-xs text-primary-foreground/50 font-body tracking-wide">
            {projects[lightbox].caption}
          </p>
        </div>
      )}
    </Layout>
  );
};

export default Commercial;
