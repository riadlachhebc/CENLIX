"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Headphones, ArrowRight } from "lucide-react";
import { allCategorizedFaqs, FaqItem } from "@/lib/faqData";
import { FaqAccordionItem } from "./FaqSection";

const CATEGORIES = ["SUBSCRIPTION", "ACTIVATION", "DEVICES", "BILLING"] as const;

// Search the visible answer text only, not link targets: "[anchor](/path)" -> "anchor".
const visibleText = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "");

const matchesTerm = (item: FaqItem, term: string) =>
  !term ||
  item.question.toLowerCase().includes(term) ||
  visibleText(item.answer).toLowerCase().includes(term);

/**
 * FAQ directory. All categories, questions and answers are rendered into the
 * HTML on the server; tabs, search and the accordion only toggle visibility.
 * When the search box has text, matches from every category are shown.
 */
export default function FaqClient() {
  const [activeTab, setActiveTab] = useState<string>("SUBSCRIPTION");
  const [openId, setOpenId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const term = searchTerm.trim().toLowerCase();
  const isSearching = term.length > 0;
  const totalMatches = CATEGORIES.reduce(
    (sum, cat) => sum + (allCategorizedFaqs[cat] || []).filter((i) => matchesTerm(i, term)).length,
    0
  );

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            HELP CENTER & QUESTIONS
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl text-brand-black tracking-tight leading-none">
            FREQUENTLY ASKED{" "}
            <br />
            <span className="text-brand-orange">QUESTIONS.</span>
          </h1>
          <p className="mt-4 text-brand-gray text-base sm:text-lg font-sans">
            Find answers to common questions about CENLIX IPTV subscriptions, service activation, supported devices, and account management.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-10">
          <Search aria-hidden="true" className="w-5 h-5 text-brand-gray absolute left-4 top-1/2 -translate-y-1/2" />
          <label htmlFor="faq-search" className="sr-only">
            Search frequently asked questions
          </label>
          <input
            id="faq-search"
            type="search"
            placeholder="Search questions or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-brand-black/10 text-sm font-sans text-brand-black shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className={`flex flex-wrap items-center justify-center gap-2 mb-12 ${isSearching ? "opacity-50" : ""}`}
        >
          {CATEGORIES.map((cat) => {
            const isActive = !isSearching && activeTab === cat;
            return (
              <button
                key={cat}
                id={`faq-tab-${cat}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`faq-panel-${cat}`}
                onClick={() => {
                  setActiveTab(cat);
                  setOpenId(null);
                  setSearchTerm("");
                }}
                className={`px-5 py-2.5 rounded-full font-condensed font-bold tracking-wider text-xs sm:text-sm transition-all ${
                  isActive
                    ? "bg-[#101010] text-white shadow-md scale-105"
                    : "bg-white text-brand-black/70 hover:text-brand-black hover:bg-white/80 border border-brand-black/5"
                }`}
              >
                {cat} FAQS
              </button>
            );
          })}
        </div>

        {/* Category Panels: every panel is in the HTML; inactive ones are hidden */}
        <div className="space-y-10">
          {CATEGORIES.map((cat) => {
            const items = allCategorizedFaqs[cat] || [];
            const panelMatches = items.filter((i) => matchesTerm(i, term)).length;
            const panelVisible = isSearching ? panelMatches > 0 : activeTab === cat;

            return (
              <div
                key={cat}
                id={`faq-panel-${cat}`}
                role="tabpanel"
                aria-labelledby={`faq-tab-${cat}`}
                hidden={!panelVisible}
                className="space-y-4"
              >
                {isSearching && (
                  <p className="text-xs font-condensed font-bold tracking-wider text-brand-black/70 uppercase px-2">
                    {cat} FAQS
                  </p>
                )}
                {items.map((item) => (
                  <FaqAccordionItem
                    key={item.id}
                    item={item}
                    isOpen={openId === item.id}
                    onToggle={() => toggleItem(item.id)}
                    headingLevel="h2"
                    hidden={!matchesTerm(item, term)}
                  />
                ))}
              </div>
            );
          })}

          {isSearching && totalMatches === 0 && (
            <div className="py-16 text-center rounded-3xl bg-white border border-brand-black/5 p-6">
              <p className="text-brand-gray font-sans text-sm">
                No matching questions found for &ldquo;{searchTerm}&rdquo;.
              </p>
            </div>
          )}
        </div>

        {/* Support Callout Banner */}
        <div className="mt-16 rounded-3xl bg-brand-black text-white p-8 sm:p-10 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
              <Headphones aria-hidden="true" className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display uppercase text-xl sm:text-2xl text-white">
                NEED SUBSCRIPTION ASSISTANCE?
              </h2>
              <p className="text-xs sm:text-sm text-white/70 font-sans mt-0.5">
                Our support team is available to assist with plan questions and device setup instructions.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-brand-black font-condensed font-bold tracking-wider text-xs hover:bg-brand-orange hover:text-white transition-colors shrink-0"
          >
            <span>CONTACT US</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
