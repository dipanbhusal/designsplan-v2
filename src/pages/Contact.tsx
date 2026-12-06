import { useState, FormEvent } from "react";
import Layout from "@/components/Layout";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast.success("Message sent. We'll be in touch.");
    setForm({ firstName: "", lastName: "", email: "", message: "" });
  };

  return (
    <Layout>
      <div className="page-container py-24">
        <p className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body font-normal">
          Reach Out
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light mb-6">
          Contact
        </h1>
        <div className="section-divider" />

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-16 mt-16">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs tracking-architectural uppercase text-muted-foreground mb-2 font-body font-normal">
                  First Name
                </label>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-2 text-sm font-light focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs tracking-architectural uppercase text-muted-foreground mb-2 font-body font-normal">
                  Last Name
                </label>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-2 text-sm font-light focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs tracking-architectural uppercase text-muted-foreground mb-2 font-body font-normal">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent border-b border-border py-2 text-sm font-light focus:outline-none focus:border-foreground transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs tracking-architectural uppercase text-muted-foreground mb-2 font-body font-normal">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-border py-2 text-sm font-light focus:outline-none focus:border-foreground transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="text-sm tracking-architectural uppercase font-body font-normal border-b border-foreground pb-1 hover:text-muted-foreground hover:border-muted-foreground transition-colors duration-300 active:scale-[0.97]"
            >
              Send Message
            </button>
          </form>

          <div className="space-y-6">
            <div>
              <h3 className="text-xs tracking-architectural uppercase text-muted-foreground mb-3 font-body font-normal">
                Email
              </h3>
              <a href="mailto:dipan@designsplan.com" className="text-sm font-light hover:text-muted-foreground transition-colors">
                dipan@designsplan.com
              </a>
            </div>
            <div>
              <h3 className="text-xs tracking-architectural uppercase text-muted-foreground mb-3 font-body font-normal">
                Phone
              </h3>
              <a href="tel:+12404056172" className="text-sm font-light hover:text-muted-foreground transition-colors">
                +1 (240) 405-6172
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
