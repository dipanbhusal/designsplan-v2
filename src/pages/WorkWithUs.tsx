import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const WorkWithUs = () => (
  <Layout>
    <div className="page-container py-24">
      <p className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body font-normal">
        Collaborate
      </p>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light mb-6">
        Work with Us
      </h1>
      <div className="section-divider" />

      <div className="max-w-xl mt-16">
        <p className="text-lg font-light leading-relaxed text-muted-foreground mb-8">
          Architecture, Engineering, Design and Construction professionals can reach out to discuss working together on projects in North Carolina and other states, as well as concepts for projects at any location.
        </p>
        <Link
          to="/contact"
          className="inline-block text-sm tracking-architectural uppercase font-body font-normal border-b border-foreground pb-1 hover:text-muted-foreground hover:border-muted-foreground transition-colors duration-300"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  </Layout>
);

export default WorkWithUs;
