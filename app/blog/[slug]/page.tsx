import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  Info,
} from "lucide-react";
import { blogPosts, BlogPost } from "@/lib/blogData";
import WaveMesh from "@/components/WaveMesh";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const metaTitle = post.metaTitle || `${post.title} | CENLIX`;
  const metaDescription = post.metaDescription || post.excerpt;

  return {
    title: {
      absolute: metaTitle,
    },
    description: metaDescription,
    alternates: {
      canonical: `https://cenlix.com/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: metaTitle,
      description: metaDescription,
      url: `https://cenlix.com/blog/${post.slug}`,
      publishedTime: post.publishedAtISO,
      modifiedTime: post.updatedAtISO,
      images: [
        {
          url: "https://cenlix.com/og-image.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: ["https://cenlix.com/og-image.png"],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `https://cenlix.com/blog/${post.slug}#article`,
    mainEntityOfPage: `https://cenlix.com/blog/${post.slug}`,
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: post.publishedAtISO,
    dateModified: post.updatedAtISO,
    author: {
      "@type": "Organization",
      name: "CENLIX",
      url: "https://cenlix.com",
    },
    publisher: {
      "@type": "Organization",
      name: "CENLIX",
      url: "https://cenlix.com",
      logo: {
        "@type": "ImageObject",
        url: "https://cenlix.com/logo.png",
      },
    },
    image: "https://cenlix.com/og-image.png",
  };

  return (
    <article className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-condensed font-bold tracking-wider text-brand-black/70 hover:text-brand-orange uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO ALL POSTS</span>
          </Link>
        </div>

        {/* Category Pill Tag */}
        <div className="mb-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-orange/15 text-brand-orange text-xs font-condensed font-bold tracking-wider uppercase border border-brand-orange/20">
            {post.category}
          </span>
        </div>

        {/* Oversized Anton Condensed Headline */}
        <h1 className="font-display uppercase text-4xl sm:text-6xl md:text-7xl text-brand-black tracking-tight leading-[0.95] mb-6">
          {post.title}
        </h1>

        {/* Excerpt / Lead */}
        <p className="text-base sm:text-xl text-brand-gray font-sans leading-relaxed mb-8">
          {post.excerpt}
        </p>

        {/* Meta Bar */}
        <div className="py-4 border-y border-brand-black/10 flex flex-wrap items-center justify-between gap-4 text-xs font-condensed tracking-wider font-semibold text-brand-black/70 mb-10">
          <div className="flex items-center gap-2">
            <span className="font-bold uppercase text-brand-black">CENLIX EDITORIAL TEAM</span>
          </div>

          <div className="flex items-center gap-4 text-brand-gray">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-orange" />
              {post.publishedAt}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-purple" />
              {post.readTime}
            </span>
          </div>
        </div>

        {/* Hero Feature Banner with 3D Wave Mesh */}
        <div className="rounded-[36px] overflow-hidden relative shadow-xl border border-brand-black/5 h-64 sm:h-80 w-full mb-12">
          <WaveMesh theme={post.theme} showDots={true} intensity="vibrant" />
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-black/60 backdrop-blur-xl border border-white/20 text-center max-w-md">
              <span className="text-xs font-condensed font-bold tracking-widest text-brand-green uppercase block mb-1">
                CENLIX KNOWLEDGEBASE
              </span>
              <span className="font-display uppercase text-2xl sm:text-3xl text-white tracking-wide block">
                {post.category}
              </span>
            </div>
          </div>
        </div>

        {/* Article Body Content */}
        <div className="space-y-10 text-brand-black font-sans leading-relaxed">
          {/* Intro paragraph */}
          <p className="text-lg sm:text-xl font-normal text-brand-black/90 leading-relaxed">
            {post.content.intro}
          </p>

          {/* Sections */}
          {post.content.sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-4 pt-4">
              <h2 className="font-display uppercase text-2xl sm:text-3xl text-brand-black tracking-wide">
                {section.heading}
              </h2>

              {section.body.map((para, pIdx) => (
                <p key={pIdx} className="text-base text-brand-gray leading-relaxed">
                  {para}
                </p>
              ))}

              {/* Numbered steps if present */}
              {section.steps && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-black/5 shadow-sm space-y-3.5 my-6">
                  {section.steps.map((stepText, stepIdx) => (
                    <div key={stepIdx} className="flex items-start gap-3.5 text-sm sm:text-base">
                      <span className="w-6 h-6 rounded-full bg-brand-black text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {stepIdx + 1}
                      </span>
                      <span className="text-brand-black">{stepText}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Callout box if present */}
              {section.callout && (
                <div className="p-5 rounded-2xl bg-brand-orange/10 border border-brand-orange/30 text-brand-black flex items-start gap-3 my-4">
                  <Info className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <strong className="uppercase font-condensed font-bold tracking-wider block mb-0.5 text-brand-orange">
                      IMPORTANT NOTE:
                    </strong>
                    <span>{section.callout.text}</span>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Conclusion */}
          <div className="pt-6 border-t border-brand-black/10">
            <h3 className="font-display uppercase text-2xl text-brand-black mb-2">SUMMARY</h3>
            <p className="text-base text-brand-gray leading-relaxed">{post.content.conclusion}</p>
          </div>
        </div>

        {/* Other Posts Section */}
        <div className="mt-20 pt-14 border-t border-brand-black/10">
          <div className="text-center mb-10">
            <h3 className="font-display uppercase text-3xl sm:text-4xl text-brand-black tracking-tight">
              OTHER POSTS
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherPosts.map((op) => (
              <div
                key={op.slug}
                className="rounded-3xl bg-white border border-brand-black/5 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-bg text-brand-black font-condensed font-bold text-[10px] tracking-wider uppercase mb-2 inline-block">
                    {op.category}
                  </span>
                  <h4 className="font-display uppercase text-xl text-brand-black leading-snug hover:text-brand-orange transition-colors">
                    <Link href={`/blog/${op.slug}`}>{op.title}</Link>
                  </h4>
                  <p className="text-xs text-brand-gray mt-2 line-clamp-2">{op.excerpt}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-brand-black/5 flex items-center justify-between text-xs font-condensed">
                  <span className="text-brand-gray">{op.readTime}</span>
                  <Link
                    href={`/blog/${op.slug}`}
                    className="text-brand-orange font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>READ GUIDE</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
