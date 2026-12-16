import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, ArrowUpRight } from "lucide-react";
import { blogPosts, FEATURED_SLUGS } from "@/lib/blogData";
import BlogCover from "@/components/BlogCover";

export const BlogSection: React.FC = () => {
  const featuredPosts = FEATURED_SLUGS.map((slug) => blogPosts.find((p) => p.slug === slug)).filter(
    (p): p is (typeof blogPosts)[number] => Boolean(p)
  );

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-3">
              EDITORIAL & GUIDES
            </span>
            <h2 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none">
              IPTV INSIGHTS &
              {" "}<br />
              <span className="text-brand-orange">SETUP GUIDES.</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-black text-white font-condensed font-bold tracking-wider text-sm hover:bg-brand-orange transition-colors self-start md:self-auto"
          >
            <span>VIEW ALL POSTS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Editorial Cards Grid — Matching Reference Screenshots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-4xl bg-white border border-brand-black/5 shadow-card hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Article cover illustration */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                <BlogCover slug={post.slug} theme={post.theme} />

                {/* Category Pill Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-brand-black/85 backdrop-blur-md text-white text-[11px] font-condensed font-bold tracking-wider uppercase border border-white/10">
                    {post.category}
                  </span>
                </div>

                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/10 transition-colors duration-300" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta info */}
                  <div className="flex items-center gap-3 text-xs text-brand-gray font-condensed tracking-wider font-semibold mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.publishedAt}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display uppercase text-2xl text-brand-black leading-tight group-hover:text-brand-orange transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="mt-3 text-brand-gray text-xs sm:text-sm font-sans line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Read Link */}
                <div className="mt-6 pt-4 border-t border-brand-black/5 flex items-center justify-between">
                  <span className="text-xs font-condensed font-bold tracking-wider text-brand-black group-hover:text-brand-orange transition-colors inline-flex items-center gap-1">
                    <span>READ GUIDE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11px] text-brand-gray font-condensed font-bold uppercase">
                    CENLIX EDITORIAL
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
