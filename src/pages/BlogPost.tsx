import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock, Link2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import Layout from "@/components/Layout";
import { posts } from "@/data/blogPosts";
import { useSEO } from "@/hooks/useSEO";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const postIndex = posts.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? posts[postIndex] : null;

  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useSEO({
    title: post ? post.title : "Journal",
    description: post
      ? post.excerpt
      : "Architectural insights and studio notes from DesignsPlan.",
    path: post ? `/blog/${post.slug}` : "/blog",
  });

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  if (!post) return <Navigate to="/blog" replace />;

  const words = post.content.join(" ").trim().split(/\s+/).length;
  const readingTime = `${Math.max(1, Math.ceil(words / 200))} min read`;
  const prevPost = postIndex > 0 ? posts[postIndex - 1] : null;
  const nextPost = postIndex < posts.length - 1 ? posts[postIndex + 1] : null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <Layout>
      {/* Reading progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-purple-950 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="min-h-screen bg-[#F5F5FF] text-purple-950">
        <div className="page-container py-20 md:py-24">
          <div className="max-w-2xl mx-auto">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs tracking-architectural uppercase text-purple-950/65 hover:text-purple-950 transition-colors font-body mb-10 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 rounded-sm"
            >
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              Back to Journal
            </Link>

            <article className="rounded-2xl bg-white/70 backdrop-blur-md border border-white/90 p-8 sm:p-10 md:p-12 shadow-[0_1px_3px_rgba(30,15,50,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-purple-100 border border-purple-950/10 px-3 py-1 text-[10px] tracking-architectural uppercase text-purple-950/85 font-body">
                    {post.category}
                  </span>
                  <time className="text-xs text-purple-950/60 font-body">
                    {post.date}
                  </time>
                  <span className="text-purple-950/30" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-purple-950/60 font-body">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {readingTime}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-full bg-purple-100/80 border border-purple-950/10 px-3.5 min-h-[36px] text-[11px] tracking-architectural uppercase text-purple-950/75 hover:text-purple-950 hover:bg-purple-100 transition-colors font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Share
                    </>
                  )}
                </button>
              </div>

              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-purple-950 text-balance mb-6"
                style={{ lineHeight: "1.12" }}
              >
                {post.title}
              </h1>

              <p className="text-base sm:text-lg text-purple-950/75 font-body leading-relaxed pb-8 mb-8 border-b border-purple-950/10">
                {post.excerpt}
              </p>

              <div className="prose prose-slate max-w-none font-body prose-headings:font-display prose-headings:font-normal prose-headings:text-purple-950 prose-p:text-purple-950/80 prose-p:leading-[1.85] prose-a:text-purple-950 prose-strong:text-purple-950 prose-li:text-purple-950/80">
                <ReactMarkdown>{post.body}</ReactMarkdown>
              </div>
            </article>

            {/* Previous / Next Article Navigation */}
            {(prevPost || nextPost) && (
              <nav
                aria-label="Article navigation"
                className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {prevPost ? (
                  <Link
                    to={`/blog/${prevPost.slug}`}
                    className="group rounded-2xl bg-white/55 backdrop-blur-md border border-white/80 p-6 hover:bg-white/85 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] tracking-architectural uppercase text-purple-950/55 font-body mb-2">
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      Previous
                    </span>
                    <p className="font-display text-xl text-purple-950 group-hover:text-purple-800 transition-colors">
                      {prevPost.title}
                    </p>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextPost && (
                  <Link
                    to={`/blog/${nextPost.slug}`}
                    className="group rounded-2xl bg-white/55 backdrop-blur-md border border-white/80 p-6 text-left sm:text-right hover:bg-white/85 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] tracking-architectural uppercase text-purple-950/55 font-body mb-2">
                      Next
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <p className="font-display text-xl text-purple-950 group-hover:text-purple-800 transition-colors">
                      {nextPost.title}
                    </p>
                  </Link>
                )}
              </nav>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BlogPost;
