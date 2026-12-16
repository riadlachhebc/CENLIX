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
import BlogCover from "@/components/BlogCover";
import BlogFigure from "@/components/BlogFigure";
import ArticleCta from "@/components/ArticleCta";
import RichText from "@/components/RichText";
import { pageMetadata, SITE_URL } from "@/lib/seo";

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

  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: metaTitle,
    description: metaDescription,
    openGraph: {
      type: "article",
      publishedTime: post.publishedAtISO,
      modifiedTime: post.updatedAtISO,
    },
    image: articleImage(post),
  });
}

/** Per-article share image, drawn by app/og/[slug]/route.tsx. */
function articleImage(post: BlogPost) {
  return { url: `${SITE_URL}/og/${post.slug}`, width: 1200, height: 630, alt: post.title };
}

const CALLOUT_LABEL = { tip: "TIP", important: "IMPORTANT", note: "NOTE" } as const;

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  // Related guides: same category first, then the next posts in circular
  // order. The circular fallback guarantees every article is linked from at
  // least one other article (not just the first two in the list).
  const index = blogPosts.findIndex((p) => p.slug === post.slug);
  const others = [...blogPosts.slice(index + 1), ...blogPosts.slice(0, index)];
  const otherPosts = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 2);

  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const shortTitle = post.metaTitle?.replace(/\s*\|\s*CENLIX$/, "") || post.title;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: articleUrl,
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: post.publishedAtISO,
    dateModified: post.updatedAtISO,
    inLanguage: "en-US",
    // TODO: switch to a Person author (with a bio page) once a real, named
    // author is attached to each guide.
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CENLIX",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CENLIX",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    image: articleImage(post).url,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: shortTitle, item: articleUrl },
    ],
  };

  return (
    <article className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-condensed font-bold tracking-wider text-brand-black/70 uppercase">
            <li>
              <Link href="/" className="hover:text-brand-orange transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="inline-flex items-center gap-1.5 hover:text-brand-orange transition-colors">
                <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5" />
                Guides
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-brand-black truncate max-w-[16rem] sm:max-w-md">
              {shortTitle}
            </li>
          </ol>
        </nav>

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
            <Link href="/about" className="font-bold uppercase text-brand-black hover:text-brand-orange transition-colors">
              CENLIX EDITORIAL TEAM
            </Link>
          </div>

          <div className="flex items-center gap-4 text-brand-gray">
            <span className="flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="w-3.5 h-3.5 text-brand-orange" />
              {post.updatedAt !== post.publishedAt ? (
                <>
                  Updated <time dateTime={post.updatedAtISO}>{post.updatedAt}</time>
                </>
              ) : (
                <time dateTime={post.publishedAtISO}>{post.publishedAt}</time>
              )}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-purple" />
              {post.readTime}
            </span>
          </div>
        </div>

        {/* Article cover illustration */}
        <div className="rounded-[36px] overflow-hidden relative shadow-xl border border-brand-black/5 h-64 sm:h-80 w-full mb-12">
          <BlogCover slug={post.slug} theme={post.theme} />
          <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[11px] font-condensed font-bold tracking-wider uppercase border border-white/15">
            {post.category}
          </span>
        </div>

        {/* Article Body Content */}
        <div className="space-y-10 text-brand-black font-sans leading-relaxed">
          {/* Intro paragraph */}
          <p className="text-lg sm:text-xl font-normal text-brand-black/90 leading-relaxed">
            <RichText text={post.content.intro} />
          </p>

          {/* Sections */}
          {post.content.sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-4 pt-4">
              <h2 className="font-display uppercase text-2xl sm:text-3xl text-brand-black tracking-wide">
                {section.heading}
              </h2>

              {section.body.map((para, pIdx) => (
                <p key={pIdx} className="text-base text-brand-gray leading-relaxed">
                  <RichText text={para} />
                </p>
              ))}

              {section.figure && (
                <BlogFigure
                  id={section.figure.id}
                  alt={section.figure.alt}
                  caption={section.figure.caption}
                  theme={post.theme}
                />
              )}

              {section.list && (
                <ul className="list-disc pl-6 space-y-2 text-base text-brand-gray leading-relaxed marker:text-brand-orange">
                  {section.list.map((item, iIdx) => (
                    <li key={iIdx}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              )}

              {section.code && (
                <figure className="my-4">
                  <figcaption className="text-xs font-condensed font-bold tracking-wider uppercase text-brand-black/70 mb-1.5">
                    {section.code.label}
                  </figcaption>
                  <pre className="rounded-2xl bg-[#101010] text-white/90 text-xs sm:text-sm font-mono p-4 sm:p-5 overflow-x-auto whitespace-pre">
                    <code>{section.code.text}</code>
                  </pre>
                </figure>
              )}

              {section.table && (
                <div className="my-6">
                  <div className="rounded-3xl bg-white border border-brand-black/5 shadow-sm overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <caption className="sr-only">{section.table.caption}</caption>
                      <thead>
                        <tr className="bg-brand-bg border-b border-brand-black/10 font-condensed text-xs uppercase tracking-wider text-brand-black/80">
                          {section.table.headers.map((h, hIdx) => (
                            <th key={hIdx} scope="col" className="py-3.5 px-4 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-black/5">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="align-top">
                            {row.map((cell, cIdx) =>
                              cIdx === 0 ? (
                                <th key={cIdx} scope="row" className="py-3.5 px-4 font-semibold text-brand-black">
                                  <RichText text={cell} />
                                </th>
                              ) : (
                                <td key={cIdx} className="py-3.5 px-4 text-brand-gray">
                                  <RichText text={cell} />
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {section.table.note && (
                    <p className="mt-2 text-xs text-brand-gray leading-relaxed">
                      <RichText text={section.table.note} />
                    </p>
                  )}
                </div>
              )}

              {/* Numbered steps if present */}
              {section.steps && (
                <ol className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-black/5 shadow-sm space-y-3.5 my-6">
                  {section.steps.map((stepText, stepIdx) => (
                    <li key={stepIdx} className="flex items-start gap-3.5 text-sm sm:text-base">
                      <span
                        aria-hidden="true"
                        className="w-6 h-6 rounded-full bg-brand-black text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5"
                      >
                        {stepIdx + 1}
                      </span>
                      <span className="text-brand-black">
                        <RichText text={stepText} />
                      </span>
                    </li>
                  ))}
                </ol>
              )}

              {/* Callout box if present */}
              {section.callout && (
                <div className="p-5 rounded-2xl bg-brand-orange/10 border border-brand-orange/30 text-brand-black flex items-start gap-3 my-4">
                  <Info aria-hidden="true" className="w-5 h-5 text-brand-orange-dark shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <strong className="uppercase font-condensed font-bold tracking-wider block mb-0.5 text-brand-black">
                      {CALLOUT_LABEL[section.callout.type]}
                    </strong>
                    <span>
                      <RichText text={section.callout.text} />
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Frequently asked questions */}
          {post.content.faqs && post.content.faqs.length > 0 && (
            <section aria-labelledby="article-faq" className="pt-4 space-y-4">
              <h2 id="article-faq" className="font-display uppercase text-2xl sm:text-3xl text-brand-black tracking-wide">
                FREQUENTLY ASKED QUESTIONS
              </h2>
              <div className="space-y-3">
                {post.content.faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl bg-white border border-brand-black/5 shadow-sm p-5 sm:p-6">
                    <h3 className="font-condensed font-bold text-lg text-brand-black leading-snug">{f.q}</h3>
                    <p className="mt-1.5 text-base text-brand-gray leading-relaxed">
                      <RichText text={f.a} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Conclusion */}
          <div className="pt-6 border-t border-brand-black/10">
            <h2 className="font-display uppercase text-2xl text-brand-black mb-2">SUMMARY</h2>
            <p className="text-base text-brand-gray leading-relaxed">
              <RichText text={post.content.conclusion} />
            </p>
          </div>

          {/* Call to action */}
          <ArticleCta />

          {post.sources && post.sources.length > 0 && (
            <div className="pt-6 border-t border-brand-black/10">
              <h2 className="font-condensed font-bold uppercase tracking-wider text-sm text-brand-black mb-2">
                SOURCES
              </h2>
              <ul className="space-y-1.5 text-sm text-brand-gray">
                {post.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-brand-black"
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-brand-gray">Sources checked on {post.updatedAt}.</p>
            </div>
          )}
        </div>

        {/* Other Posts Section */}
        <div className="mt-20 pt-14 border-t border-brand-black/10">
          <div className="text-center mb-10">
            <h2 className="font-display uppercase text-3xl sm:text-4xl text-brand-black tracking-tight">
              RELATED GUIDES
            </h2>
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
                  <h3 className="font-display uppercase text-xl text-brand-black leading-snug hover:text-brand-orange transition-colors">
                    <Link href={`/blog/${op.slug}`}>{op.title}</Link>
                  </h3>
                  <p className="text-xs text-brand-gray mt-2 line-clamp-2">{op.excerpt}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-brand-black/5 flex items-center justify-between text-xs font-condensed">
                  <span className="text-brand-gray">{op.readTime}</span>
                  <Link
                    href={`/blog/${op.slug}`}
                    className="text-brand-orange font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>READ GUIDE</span>
                    <span className="sr-only">: {op.title.toLowerCase()}</span>
                    <ArrowRight aria-hidden="true" className="w-3 h-3" />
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
