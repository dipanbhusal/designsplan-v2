import { Mail } from "lucide-react";
import Layout from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";

const team = [
  {
    name: "Dipan Ghimire",
    role: "Founder & Lead Designer",
    image: "https://designsplan.com/about/dipan-gh.jpg",
    bio: "Started building blueprint creation and design after graduating from Fairmont State University, West Virginia with an Engineering Degree. My approach toward projects is to meet requirements of the tenants, owners and the building standards.",
  },
];

const techLead = {
  name: "Dipan Bhusal",
  role: "Technical Lead & Software Architect",
  email: "dipanbhusal9@gmail.com",
  bio: "Full-stack software engineer with 5+ years of experience designing and scaling reliable digital products across FinTech, EdTech, and AWS cloud infrastructure. Leads web architecture, security, and digital systems for DesignsPlan.",
  domains: ["Full-Stack Engineering", "FinTech", "EdTech", "AWS"],
};

const About = () =>
{
  useSEO({
    title: "About DesignsPlan",
    description:
      "Meet the team behind DesignsPlan — architectural design drawings for buildings and retail spaces since 2006.",
    path: "/about",
  });

  return (
    <Layout>
      <div className="page-container py-24">
        <p className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body">
          Studio
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-normal mb-6" style={{ lineHeight: "1.1" }}>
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

        {/* Technology & Digital */}
        <section className="mt-24 pt-14 border-t border-border">
          <p className="text-xs tracking-architectural uppercase text-muted-foreground mb-6 font-body">
            Technology
          </p>
          <div className="max-w-2xl rounded-2xl bg-white/70 backdrop-blur-md border border-purple-950/10 p-8 sm:p-10 shadow-[0_1px_3px_rgba(30,15,50,0.04)]">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-purple-950 mb-1">
              {techLead.name}
            </h2>
            <p className="text-xs tracking-architectural uppercase text-primary font-body mb-5">
              {techLead.role}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              {techLead.bio}
            </p>
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {techLead.domains.map((domain) => (
                <span
                  key={domain}
                  className="rounded-full bg-purple-100/80 border border-purple-950/10 px-3 py-1 text-[11px] tracking-wide text-purple-950/80 font-body"
                >
                  {domain}
                </span>
              ))}
            </div>
            <a
              href={`mailto:${techLead.email}`}
              className="inline-flex items-center gap-2 text-xs tracking-architectural uppercase font-body text-purple-950/75 hover:text-purple-950 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              {techLead.email}
            </a>
          </div>
        </section>

        <div className="mt-20 border-t border-border pt-12">
          <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
            Thanks and gratitude to all DesignsPlan customers, partners, supporters, well-wishers, family members and friends.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default About;
