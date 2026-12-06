import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { posts } from "@/data/blogPosts";

const Blog = () => (
  <Layout>
    <div className="page-container py-24">
      <p className="text-xs tracking-architectural uppercase text-muted-foreground mb-4 font-body">
        Journal
      </p>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-normal mb-6" style={{ lineHeight: '1.1' }}>
        Blog
      </h1>
      <div className="section-divider" />

      <div className="mt-16 space-y-0">
        {posts.map((post) => (
          <Link to={`/blog/${post.slug}`} key={post.slug}>
            <article className="group border-b border-border py-10 first:pt-0">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1 max-w-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] tracking-architectural uppercase text-primary font-body">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-body">
                      {post.date}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-normal mb-3 group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <span className="text-xs tracking-architectural uppercase font-body text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2 md:mt-6 shrink-0">
                  Read →
                </span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  </Layout>
);

export default Blog;
