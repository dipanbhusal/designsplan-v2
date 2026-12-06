import { useParams, Link, Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { posts } from "@/data/blogPosts";
import { ArrowLeft } from "lucide-react";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <Layout>
      <div className="page-container py-24">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs tracking-architectural uppercase text-muted-foreground hover:text-foreground transition-colors font-body mb-12"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Back to Journal
        </Link>

        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] tracking-architectural uppercase text-primary font-body">
              {post.category}
            </span>
            <span className="text-[10px] text-muted-foreground font-body">
              {post.date}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal mb-6" style={{ lineHeight: '1.15' }}>
            {post.title}
          </h1>

          <div className="section-divider" />

          <div className="space-y-6">
            {post.content.map((paragraph, i) => (
              <p key={i} className="text-base text-muted-foreground leading-[1.8]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BlogPost;
