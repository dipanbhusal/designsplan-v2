import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Search, X } from "lucide-react";
import Layout from "@/components/Layout";
import { posts, type BlogPost } from "@/data/blogPosts";
import { useSEO } from "@/hooks/useSEO";

const getReadingTime = (post: BlogPost) => {
  const words = post.content.join(" ").trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
};

const Blog = () => {
  useSEO({
    title: "Journal & Blog",
    description:
      "Notes on architectural drawings, building codes, MEP coordination, and studio practice from DesignsPlan.",
    path: "/blog",
  });

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    []
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.content.some((p) => p.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const showFeatured =
    selectedCategory === "All" && !query.trim() && filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const listPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <Layout>
      <div className="min-h-screen bg-[#F5F5FF] text-purple-950">
        <div className="page-container py-20 md:py-24">
          {/* Header */}
          <div className="max-w-2xl">
            <p className="text-xs tracking-architectural uppercase text-purple-950/60 mb-4 font-body">
              Journal
            </p>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-display font-normal text-purple-950 tracking-tight mb-4"
              style={{ lineHeight: "1.05" }}
            >
              Blog
            </h1>
            <p className="text-base text-purple-950/70 font-body leading-relaxed">
              Notes on architectural drawings, building codes, and studio
              practice.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-purple-950/10">
            <div
              role="group"
              aria-label="Filter by category"
              className="flex items-center gap-2 flex-wrap"
            >
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] px-4 rounded-full text-xs tracking-architectural uppercase font-body transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 focus-visible:ring-offset-2 focus-visible:ring-offset-purple-100 ${
                      isActive
                        ? "bg-purple-950 text-purple-50"
                        : "bg-white/60 text-purple-950/75 border border-purple-950/10 hover:bg-white/90 hover:text-purple-950"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-purple-950/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full min-h-[42px] pl-10 pr-9 rounded-full bg-white/70 backdrop-blur-md border border-purple-950/15 text-sm text-purple-950 placeholder:text-purple-950/45 font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 focus-visible:bg-white transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-purple-950/50 hover:text-purple-950 hover:bg-purple-950/5 transition-colors"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Featured Post */}
          {featuredPost && (
            <div className="mt-10">
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="group block rounded-2xl bg-white/70 backdrop-blur-md border border-white/90 p-8 md:p-10 shadow-[0_1px_3px_rgba(30,15,50,0.05)] hover:bg-white/90 hover:border-purple-950/15 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 focus-visible:ring-offset-2 focus-visible:ring-offset-purple-100"
              >
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="inline-flex items-center rounded-full bg-purple-950 text-purple-50 px-3 py-1 text-[10px] tracking-architectural uppercase font-body">
                    Latest
                  </span>
                  <span className="text-[11px] tracking-architectural uppercase text-purple-950/70 font-body">
                    {featuredPost.category}
                  </span>
                  <span className="text-purple-950/30" aria-hidden="true">
                    ·
                  </span>
                  <time className="text-xs text-purple-950/60 font-body">
                    {featuredPost.date}
                  </time>
                  <span className="text-purple-950/30" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-purple-950/60 font-body">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {getReadingTime(featuredPost)}
                  </span>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="max-w-2xl">
                    <h2 className="font-display text-3xl sm:text-4xl font-normal text-purple-950 leading-tight mb-3 group-hover:text-purple-800 transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-base text-purple-950/70 font-body leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs tracking-architectural uppercase font-body text-purple-950 shrink-0">
                    Read Article
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </div>
          )}

          {/* Articles List */}
          {listPosts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {listPosts.map((post) => (
                <Link
                  to={`/blog/${post.slug}`}
                  key={post.slug}
                  className="group rounded-2xl bg-white/55 backdrop-blur-md border border-white/80 p-7 flex flex-col justify-between min-h-[220px] shadow-[0_1px_2px_rgba(30,15,50,0.04)] hover:bg-white/85 hover:border-purple-950/15 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 focus-visible:ring-offset-2 focus-visible:ring-offset-purple-100"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="rounded-full bg-purple-100 border border-purple-950/10 px-2.5 py-0.5 text-[10px] tracking-architectural uppercase text-purple-950/80 font-body">
                        {post.category}
                      </span>
                      <time className="text-xs text-purple-950/55 font-body">
                        {post.date}
                      </time>
                      <span className="text-purple-950/30" aria-hidden="true">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-purple-950/55 font-body">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {getReadingTime(post)}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-normal text-purple-950 leading-snug mb-3 group-hover:text-purple-800 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-purple-950/70 font-body leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-purple-950/10 flex items-center justify-between text-xs tracking-architectural uppercase font-body text-purple-950/75 group-hover:text-purple-950">
                    <span>Read Article</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            !featuredPost && (
              <div className="mt-12 rounded-2xl bg-white/60 border border-purple-950/10 p-12 text-center">
                <p className="font-display text-2xl text-purple-950 mb-2">
                  No articles found
                </p>
                <p className="text-sm text-purple-950/65 font-body mb-6">
                  Try a different keyword or clear your category filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setQuery("");
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-purple-950 text-purple-50 px-6 min-h-[42px] text-xs tracking-architectural uppercase font-body hover:bg-purple-900 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Blog;
