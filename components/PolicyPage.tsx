import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import RichText from "./RichText";
import { BUSINESS } from "@/lib/businessFacts";

export interface PolicySection {
  heading: string;
  /** Paragraphs; may contain [anchor](/path) links and **bold**. */
  body?: string[];
  list?: string[];
}

interface PolicyPageProps {
  eyebrow: string;
  title: string;
  summary: string;
  sections: PolicySection[];
}

/** Shared layout for the privacy policy, terms, refund and cancellation pages. */
export default function PolicyPage({ eyebrow, title, summary, sections }: PolicyPageProps) {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-condensed font-bold tracking-wider text-brand-black/70 hover:text-brand-orange-dark uppercase transition-colors"
          >
            <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5" />
            <span>BACK TO HOME</span>
          </Link>
        </div>

        <div className="mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            {eyebrow}
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none mb-4">
            {title}
          </h1>
          <p className="text-sm font-mono text-brand-gray">Last updated: {BUSINESS.policiesUpdated}</p>
        </div>

        {!BUSINESS.policiesLegallyReviewed && (
          <div
            role="note"
            className="mb-8 p-5 rounded-3xl bg-white border-2 border-brand-black flex items-start gap-3 text-sm font-sans text-brand-black"
          >
            <AlertTriangle aria-hidden="true" className="w-5 h-5 shrink-0 mt-0.5" />
            <p>
              <strong>Draft pending legal review.</strong> This policy describes how CENLIX currently works, but it hasn&apos;t yet been reviewed by a lawyer and may change before launch.
            </p>
          </div>
        )}

        <div className="rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card font-sans space-y-8 leading-relaxed">
          <p className="text-base sm:text-lg text-brand-black/90">
            <RichText text={summary} />
          </p>

          {sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display uppercase text-2xl text-brand-black">{section.heading}</h2>
              {section.body?.map((para, i) => (
                <p key={i} className="text-sm sm:text-base text-brand-gray">
                  <RichText text={para} />
                </p>
              ))}
              {section.list && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-brand-gray marker:text-brand-orange">
                  {section.list.map((item, i) => (
                    <li key={i}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="pt-6 border-t border-brand-black/10 space-y-2">
            <h2 className="font-display uppercase text-2xl text-brand-black">CONTACT US</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              Questions about this policy? Email{" "}
              <a
                href={`mailto:${BUSINESS.supportEmail}`}
                className="text-brand-orange-dark underline underline-offset-2 hover:text-brand-black"
              >
                {BUSINESS.supportEmail}
              </a>{" "}
              or use our{" "}
              <Link
                href="/contact"
                className="text-brand-orange-dark underline underline-offset-2 hover:text-brand-black"
              >
                contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
