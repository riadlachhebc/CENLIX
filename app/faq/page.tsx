"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, Search, Headphones, ArrowRight } from "lucide-react";
import { allCategorizedFaqs, FaqItem } from "@/lib/faqData";

export default function FaqPage() {
  const [activeTab, setActiveTab] = useState<string>("SUBSCRIPTION");
  const [openId, setOpenId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const categories = ["SUBSCRIPTION", "ACTIVATION", "DEVICES", "BILLING"];

  const currentItems = allCategorizedFaqs[activeTab] || [];

  const filteredItems = currentItems.filter((item) => {
    return (
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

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
            FREQUENTLY ASKED
            <br />
            <span className="text-brand-orange">QUESTIONS.</span>
          </h1>
          <p className="mt-4 text-brand-gray text-base sm:text-lg font-sans">
            Find answers to common questions about CENLIX IPTV subscriptions, service activation, supported devices, and account management.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-10">
          <Search className="w-5 h-5 text-brand-gray absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search questions or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-brand-black/10 text-sm font-sans text-brand-black shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveTab(cat);
                  setOpenId(null);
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

        {/* Accordion Questions List */}
        <div className="space-y-4">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-3xl transition-all duration-200 border ${
                    isOpen
                      ? "bg-white border-brand-orange/40 shadow-card"
                      : "bg-white/80 border-brand-black/5 hover:border-brand-black/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 select-none"
                  >
                    <span className="font-display uppercase text-lg sm:text-xl text-brand-black tracking-wide">
                      {item.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? "bg-brand-orange text-white rotate-180"
                          : "bg-brand-bg text-brand-black"
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 pt-1 text-brand-gray text-sm sm:text-base font-sans leading-relaxed animate-in fade-in duration-200">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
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
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display uppercase text-xl sm:text-2xl text-white">
                NEED SUBSCRIPTION ASSISTANCE?
              </h3>
              <p className="text-xs sm:text-sm text-white/60 font-sans mt-0.5">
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
