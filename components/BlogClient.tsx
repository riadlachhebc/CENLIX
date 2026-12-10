"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/lib/blogData";
import WaveMesh from "@/components/WaveMesh";

const categories = ["ALL", "SUBSCRIPTIONS", "GUIDES", "DEVICES", "STREAMING TIPS"];

export default function BlogClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "ALL" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            CENLIX GUIDES & ARTICLES
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl text-brand-black tracking-tight leading-none">
            IPTV GUIDES &
            {" "}<br />
            <span className="text-brand-orange">STREAMING TUTORIALS</span>
          </h1>
          <p className="mt-4 text-brand-gray text-base sm:text-lg font-sans max-w-xl mx-auto">
            Informational guides, setup tutorials, and helpful insights regarding IPTV subscriptions and compatible playback devices.
          </p>
        </div>

        {/* Filter Pills & Search Bar Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-14">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-5 py-2 rounded-full font-condensed font-bold tracking-wider text-xs transition-all ${
                    isActive
                      ? "bg-[#101010] text-white shadow-md scale-105"
                      : "bg-white text-brand-black/70 hover:text-brand-black hover:bg-white/80 border border-brand-black/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-brand-gray absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search guides & articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-brand-black/10 text-xs font-sans text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group rounded-4xl bg-white border border-brand-black/5 shadow-card hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Visual Top Container with 3D Wave Mesh Texture */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                  <WaveMesh theme={post.theme} showDots={true} intensity="medium" />

                  {/* Category Pill Tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-brand-black/85 backdrop-blur-md text-white text-[11px] font-condensed font-bold tracking-wider uppercase border border-white/10">
                      {post.category}
                    </span>
                  </div>

                  {/* Subtle Hover overlay */}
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
                    <h2 className="font-display uppercase text-2xl text-brand-black leading-tight group-hover:text-brand-orange transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    {/* Excerpt */}
                    <p className="mt-3 text-brand-gray text-xs sm:text-sm font-sans line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Read CTA */}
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
        ) : (
          <div className="py-20 text-center rounded-3xl bg-white border border-brand-black/5 p-8">
            <h3 className="font-display uppercase text-2xl text-brand-black">NO ARTICLES FOUND</h3>
            <p className="text-brand-gray text-sm mt-2">
              Try adjusting your category filter or search keywords.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("ALL");
                setSearchQuery("");
              }}
              className="mt-4 px-6 py-2 rounded-full bg-brand-black text-white text-xs font-condensed font-bold uppercase"
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </div>
    </div>
  );
}