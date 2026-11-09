import React from "react";
import { FileText, CheckCircle2, Layers, Headphones } from "lucide-react";

export const TrustSection: React.FC = () => {
  const pillars = [
    {
      title: "TRANSPARENT SUBSCRIPTIONS",
      desc: "Clear subscription options and straightforward pricing.",
      icon: FileText,
    },
    {
      title: "SIMPLE ACTIVATION",
      desc: "Receive clear instructions after completing your subscription.",
      icon: CheckCircle2,
    },
    {
      title: "DEVICE FLEXIBILITY",
      desc: "Access your subscription using supported devices and playback applications.",
      icon: Layers,
    },
    {
      title: "CUSTOMER ASSISTANCE",
      desc: "Get help with subscription questions and supported device setup.",
      icon: Headphones,
    },
  ];

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-3">
            SERVICE COMMITMENT
          </span>
          <h2 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none">
            WHY CHOOSE CENLIX?
          </h2>
          <p className="mt-4 text-brand-gray text-base sm:text-lg font-sans">
            We are dedicated to delivering straightforward IPTV subscription plans and dependable customer support for your home television entertainment.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-4xl bg-white p-6 sm:p-8 border border-brand-black/5 shadow-card hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-bg text-brand-orange flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display uppercase text-xl text-brand-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-gray text-xs sm:text-sm font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
