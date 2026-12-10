import React from "react";
import Link from "next/link";
import { CreditCard, CheckCircle2, Tv, ArrowRight } from "lucide-react";

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      badge: "STEP ONE",
      title: "CHOOSE YOUR PLAN",
      desc: "Explore our available subscription options and select the plan that best suits your viewing preferences.",
      icon: CreditCard,
      bgBadge: "bg-brand-orange/10 text-brand-orange",
      ctaText: "VIEW SUBSCRIPTION PLANS",
      ctaHref: "/pricing",
    },
    {
      number: "02",
      badge: "STEP TWO",
      title: "COMPLETE YOUR ORDER",
      desc: "Complete your subscription securely and provide the required information to receive your activation instructions.",
      icon: CheckCircle2,
      bgBadge: "bg-brand-purple/10 text-brand-purple",
      ctaText: "EXPLORE HOW IT WORKS",
      ctaHref: "/how-it-works",
    },
    {
      number: "03",
      badge: "STEP THREE",
      title: "ACTIVATE AND ENJOY",
      desc: "Follow the setup instructions for your compatible device and start enjoying the content included in your subscription.",
      icon: Tv,
      bgBadge: "bg-brand-green/20 text-brand-black",
      ctaText: "CONTACT SUPPORT",
      ctaHref: "/contact",
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange text-xs font-condensed font-bold tracking-wider mb-3">
            ONBOARDING PROCESS
          </span>
          <h2 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none">
            YOUR SUBSCRIPTION.
            {" "}<br />
            <span className="text-brand-orange">THREE SIMPLE STEPS.</span>
          </h2>
          <p className="mt-4 text-brand-gray text-base sm:text-lg font-sans">
            Getting started with CENLIX is straightforward. Select your plan, complete your order, and configure your compatible device with our clear instructions.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Row: Number & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-display text-4xl sm:text-5xl text-brand-black/20 group-hover:text-brand-orange transition-colors">
                      {step.number}
                    </span>
                    <div className={`w-12 h-12 rounded-2xl ${step.bgBadge} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase mb-1 block">
                    {step.badge}
                  </span>
                  <h3 className="font-display uppercase text-2xl sm:text-3xl text-brand-black mb-3">
                    {step.title}
                  </h3>
                  <p className="text-brand-gray text-sm sm:text-base font-sans leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div className="mt-8 pt-6 border-t border-brand-black/5">
                  <Link
                    href={step.ctaHref}
                    className="inline-flex items-center gap-1.5 text-xs font-condensed font-bold tracking-wider text-brand-black hover:text-brand-orange transition-colors"
                  >
                    <span>{step.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
