"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { homeFaqs, FaqItem } from "@/lib/faqData";
import RichText from "./RichText";

interface FaqSectionProps {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
  showAllLink?: boolean;
}

/**
 * Accordion of FAQ items. Every question and answer is always rendered in the
 * HTML (closed answers use the `hidden` attribute) so search engines can index
 * the full text without clicking.
 */
export const FaqSection: React.FC<FaqSectionProps> = ({
  items = homeFaqs,
  title = "FREQUENTLY ASKED QUESTIONS.",
  subtitle = "Everything you need to know about getting started, hardware compatibility, and subscription management.",
  showAllLink = true,
}) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-brand-bg relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14 sm:mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-3">
            NEED CLARIFICATION?
          </span>
          <h2 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none">
            {title}
          </h2>
          <p className="mt-4 text-brand-gray text-base sm:text-lg font-sans">
            {subtitle}
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4">
          {items.map((item) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => toggleItem(item.id)}
              headingLevel="h3"
            />
          ))}
        </div>

        {/* Link to Full FAQ */}
        {showAllLink && (
          <div className="mt-12 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#101010] text-white font-condensed font-bold tracking-wider text-sm hover:bg-brand-orange transition-colors"
            >
              <span>BROWSE ALL CATEGORIZED FAQS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

interface FaqAccordionItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  headingLevel: "h2" | "h3";
  hidden?: boolean;
}

export const FaqAccordionItem: React.FC<FaqAccordionItemProps> = ({
  item,
  isOpen,
  onToggle,
  headingLevel,
  hidden = false,
}) => {
  const Heading = headingLevel;
  const buttonId = `faq-q-${item.id}`;
  const panelId = `faq-a-${item.id}`;

  return (
    <div
      hidden={hidden}
      className={`rounded-3xl transition-all duration-200 border ${
        isOpen
          ? "bg-white border-brand-orange/40 shadow-card"
          : "bg-white/80 border-brand-black/5 hover:border-brand-black/20"
      }`}
    >
      <Heading className="m-0">
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full text-left px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 select-none"
        >
          <span className="font-display uppercase text-lg sm:text-xl text-brand-black tracking-wide">
            {item.question}
          </span>
          <span
            aria-hidden="true"
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
              isOpen ? "bg-brand-orange text-white rotate-180" : "bg-brand-bg text-brand-black"
            }`}
          >
            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </span>
        </button>
      </Heading>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="px-6 sm:px-8 pb-6 pt-1 text-brand-gray text-sm sm:text-base font-sans leading-relaxed animate-in fade-in duration-200"
      >
        <p>
          <RichText text={item.answer} />
        </p>
      </div>
    </div>
  );
};

export default FaqSection;
