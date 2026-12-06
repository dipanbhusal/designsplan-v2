import Layout from "@/components/Layout";

const team = [
  {
    name: "Dipan Ghimire",
    role: "Founder & Lead Designer",
    image: "https://designsplan.com/about/dipan-gh.jpg",
    bio: "Started building blueprint creation and design after graduating from Fairmont State University, West Virginia with an Engineering Degree. My approach toward projects is to meet requirements of the tenants, owners and the building standards.",
  },
];

const About = () => (
  <Layout>
    <div className="page-container py-24">
      <p className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body">
        Studio
      </p>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-normal mb-6" style={{ lineHeight: '1.1' }}>
        About DesignsPlan
      </h1>
      <div className="section-divider" />
      <p className="text-base text-muted-foreground max-w-2xl leading-relaxed mb-20">
        Design drawings for buildings and retail spaces. Experience since 2006. We work with architects, engineers, and contractors across states.
      </p>

      {/* Team grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {team.map((member, i) => (
          <div key={i} className="group">
            <div className="overflow-hidden bg-muted mb-4">
              <img
                src={member.image}
                alt={member.name}
                className="w-full aspect-[3/4] object-cover group-hover:scale-[1.02] transition-transform duration-700"
                loading="lazy"
              />
            </div>
            <h3 className="font-display text-xl font-normal mb-1">{member.name}</h3>
            <p className="text-xs tracking-architectural uppercase text-primary font-body mb-3">
              {member.role}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {member.bio}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-24 border-t border-border pt-12">
        <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
          Thanks and gratitude to all DesignsPlan customers, partners, supporters, well-wishers, family members and friends.
        </p>
      </div>
    </div>
  </Layout>
);

export default About;
