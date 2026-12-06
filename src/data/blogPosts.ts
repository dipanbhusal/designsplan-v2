export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  content: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "importance-of-building-drawings",
    title: "The Importance of Accurate Building Drawings",
    excerpt: "Why precise architectural drawings are the foundation of every successful construction project.",
    date: "Mar 2026",
    category: "Design",
    content: [
      "Accurate building drawings are the backbone of any construction project. They serve as the primary communication tool between architects, engineers, contractors, and building officials. Without precise drawings, the risk of costly errors, delays, and safety issues increases dramatically.",
      "At DesignsPlan, we've seen firsthand how thorough and detailed drawings save time and money. Every dimension, every annotation, every section view serves a purpose — guiding the construction team through each phase of the build with clarity and confidence.",
      "A complete drawing set typically includes foundation plans, floor plans, roof plans, elevation views, section views, and detail drawings. Each of these documents addresses a specific aspect of the building and together they form a comprehensive blueprint for construction.",
      "One of the most common issues we encounter is projects that begin with incomplete or inaccurate drawings. This leads to field changes, change orders, and disputes between parties. Investing in quality drawings upfront is always more cost-effective than dealing with problems during construction.",
      "Modern building codes have become increasingly complex, and drawings must reflect compliance with structural, energy, accessibility, and fire safety requirements. Our team stays current with code changes to ensure every drawing set meets or exceeds these standards.",
      "Whether you're planning a residential addition or a full commercial buildout, the quality of your drawings will directly impact the success of your project. We take pride in delivering drawing sets that contractors trust and building officials approve.",
    ],
  },
  {
    slug: "commercial-vs-residential",
    title: "Commercial vs Residential Design: Key Differences",
    excerpt: "Understanding the distinct requirements and approaches between commercial and residential building design.",
    date: "Feb 2026",
    category: "Insights",
    content: [
      "While the fundamental principles of building design apply to both commercial and residential projects, the differences in scope, code requirements, and stakeholder expectations make each type a distinct discipline.",
      "Commercial projects typically involve coordination with multiple engineering disciplines — Mechanical, Electrical, and Plumbing (MEP) engineers each contribute their own drawing sets that must integrate seamlessly with the architectural plans. This level of coordination requires careful planning and communication.",
      "Residential design, on the other hand, often involves a more personal relationship with the client. Homeowners have specific visions for their living spaces, and the designer must balance aesthetic preferences with structural requirements and budget constraints.",
      "Building codes differ significantly between commercial and residential construction. Commercial buildings must comply with the International Building Code (IBC), which addresses occupancy loads, accessibility requirements, fire suppression systems, and commercial-grade structural standards.",
      "Residential projects typically fall under the International Residential Code (IRC), which is specifically tailored for one- and two-family dwellings. While less complex than commercial codes, residential codes still require careful attention to structural, energy, and safety requirements.",
      "At DesignsPlan, we bring experience in both sectors. This cross-discipline knowledge allows us to apply best practices from commercial design to residential projects and vice versa, resulting in more thorough and well-considered designs regardless of project type.",
    ],
  },
  {
    slug: "working-with-engineers",
    title: "Collaborating with MEP Engineers",
    excerpt: "How DesignsPlan works with Mechanical, Electrical and Plumbing engineers for complete project delivery.",
    date: "Jan 2026",
    category: "Process",
    content: [
      "Successful commercial projects require seamless collaboration between architects, designers, and engineers. At DesignsPlan, we've developed workflows that make this coordination efficient and effective.",
      "Mechanical engineers design the HVAC systems that keep buildings comfortable year-round. Our architectural drawings must account for ductwork routing, equipment placement, and clearance requirements. We work closely with mechanical engineers early in the design process to avoid conflicts.",
      "Electrical engineers plan the power distribution, lighting, and low-voltage systems throughout the building. Our drawings provide the structural and spatial framework within which electrical systems are designed. Clear communication about ceiling heights, wall construction, and available chase spaces is essential.",
      "Plumbing engineers handle water supply, drainage, and gas systems. Their work intersects with our drawings at every floor level, requiring careful coordination of pipe routing, fixture placement, and access panels.",
      "The key to successful MEP coordination is early involvement. When engineers are brought into the project during the design phase rather than after architectural drawings are complete, potential conflicts can be identified and resolved before they become costly field problems.",
      "We use standardized file formats and layer naming conventions that make it easy for engineering teams to work with our drawings. This attention to workflow details may seem minor, but it significantly reduces errors and speeds up the overall design process.",
    ],
  },
];
