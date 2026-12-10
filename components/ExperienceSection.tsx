import React from "react";
import Link from "next/link";
import { Tv, Trophy, Film, Clapperboard, Newspaper, Compass, ArrowUpRight } from "lucide-react";
import { SERVICE_CATALOG } from "@/lib/pricingData";

export const ExperienceSection: React.FC = () => {
  const categories = [
    {
      title: "LIVE TELEVISION",
      desc: `Access ${SERVICE_CATALOG.liveChannels} available live television feeds across multiple genres, including national networks, lifestyle, entertainment, and general broadcasts.`,
      icon: Tv,
      badge: "27,000+ LIVE CHANNELS",
    },
    {
      title: "SPORTS PROGRAMMING",
      desc: "Follow available sporting events, games, and sports analysis included with your subscription, subject to applicable distribution rights.",
      icon: Trophy,
      badge: "SPORTS COVERAGE",
    },
    {
      title: "MOVIES ON DEMAND",
      desc: `Browse a selection of ${SERVICE_CATALOG.movies} available feature films from our on-demand catalog across action, comedy, drama, and classics.`,
      icon: Film,
      badge: "150,000+ MOVIES",
    },
    {
      title: "TV SERIES",
      desc: `Catch up on full seasons and episodes from a library of ${SERVICE_CATALOG.series} television series included in your subscription package.`,
      icon: Clapperboard,
      badge: "50,000+ SERIES",
    },
    {
      title: "NEWS BROADCASTS",
      desc: "Stay informed with available live news coverage, national reports, and financial updates throughout the day.",
      icon: Newspaper,
      badge: "LIVE INFORMATION",
    },
    {
      title: "DOCUMENTARIES & CULTURE",
      desc: "Explore educational programming, nature series, science specials, and cultural documentaries on demand.",
      icon: Compass,
      badge: "KNOWLEDGE & NATURE",
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-brand-black text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-dots-light opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-purple/20 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block px-4 py-1 rounded-full bg-brand-green/20 text-brand-green border border-brand-green/30 text-xs font-condensed font-bold tracking-wider mb-4">
            INCLUDED CONTENT CATALOG
          </span>
          <h2 className="font-display uppercase text-4xl sm:text-6xl md:text-7xl tracking-tight leading-none text-white">
            LIVE TV, MOVIES AND SERIES IN ONE IPTV SERVICE.
          </h2>
          <p className="mt-4 text-white/60 text-base sm:text-lg font-sans">
            Explore {SERVICE_CATALOG.liveChannels} live channels, {SERVICE_CATALOG.movies} movies, and {SERVICE_CATALOG.series} TV series available through your CENLIX IPTV subscription.
          </p>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-[#181818] border border-white/10 p-8 flex flex-col justify-between group hover:border-brand-orange/50 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 text-brand-orange flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/5 text-white/70 font-condensed font-bold text-[11px] tracking-wider uppercase border border-white/10">
                      {cat.badge}
                    </span>
                  </div>

                  <h3 className="font-display uppercase text-2xl sm:text-3xl text-white mb-2 group-hover:text-brand-orange transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-white/60 text-sm font-sans leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-condensed font-bold tracking-wider text-brand-green">
                    INCLUDED IN SUBSCRIPTION
                  </span>
                  <Link
                    href="/pricing"
                    className="text-xs font-condensed font-bold tracking-wider text-white hover:text-brand-orange inline-flex items-center gap-1 transition-colors"
                  >
                    <span>CALCULATE PLAN</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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

export default ExperienceSection;
