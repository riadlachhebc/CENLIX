import React from "react";
import { Play, Tv, Sparkles, Radio, Film, Trophy, Compass, Clock } from "lucide-react";
import { SERVICE_CATALOG } from "@/lib/pricingData";

export const EntertainmentScreenMockup: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div
      className={`relative rounded-3xl bg-[#121212] border border-white/10 shadow-2xl overflow-hidden text-white font-sans ${className}`}
    >
      {/* TV Bezel / Top Indicator Bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#161616]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs font-condensed font-bold tracking-widest text-white/60 uppercase">
            CENLIX SUBSCRIPTION SERVICE • {SERVICE_CATALOG.liveChannels} CHANNELS • {SERVICE_CATALOG.movies} MOVIES
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-white/70">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange font-bold font-condensed">
            <Radio className="w-3 h-3 animate-pulse" /> LIVE TELEVISION
          </span>
          <span className="hidden sm:inline font-mono text-white/50">US REGIONAL ROUTING</span>
        </div>
      </div>

      {/* Main Television Experience Display */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Broadcast Screen (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="relative aspect-video rounded-2xl bg-gradient-to-tr from-[#1b1429] via-[#0d1624] to-[#1f1025] border border-white/10 overflow-hidden flex flex-col justify-between p-4 sm:p-5 group">
            {/* Cinematic Gradient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-purple/25 via-transparent to-black/80 pointer-events-none" />

            {/* Top stream metadata tags */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-brand-orange text-white font-condensed font-bold text-xs">
                  LIVE BROADCAST
                </span>
                <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white/80 font-condensed text-xs border border-white/10">
                  HD / 4K STREAM
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/70 bg-black/50 px-2.5 py-1 rounded-lg backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-brand-green" />
                <span className="font-condensed font-semibold">SUBSCRIBER ACCESS</span>
              </div>
            </div>

            {/* Central Playback Symbol */}
            <div className="relative z-10 flex items-center justify-center my-auto">
              <div className="w-14 h-14 rounded-full bg-brand-orange/90 text-white flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 fill-white ml-1" />
              </div>
            </div>

            {/* Bottom Broadcast Bar */}
            <div className="relative z-10 bg-black/65 backdrop-blur-md p-3.5 rounded-xl border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-condensed text-brand-orange font-bold tracking-wider uppercase block">
                  NOW STREAMING VIA YOUR SUBSCRIPTION
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-display uppercase tracking-wide">
                  PRIME EVENING ENTERTAINMENT BROADCAST
                </h4>
              </div>
              <div className="text-right hidden sm:block">
                <span className="text-xs text-brand-green font-mono font-bold">SMOOTH BITRATE</span>
              </div>
            </div>
          </div>

          {/* Broadcast Scrubber & Category Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5 text-xs font-condensed font-bold text-white/70">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white">LIVE TV ({SERVICE_CATALOG.liveChannels})</span>
              <span className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10">MOVIES ({SERVICE_CATALOG.movies})</span>
              <span className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10">SERIES ({SERVICE_CATALOG.series})</span>
            </div>
            <span className="text-xs font-mono text-white/50">ELECTRONIC PROGRAM GUIDE SYNCED</span>
          </div>
        </div>

        {/* Entertainment Categories & EPG Schedule (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-xs font-condensed font-bold tracking-wider text-white/60 uppercase">
              AVAILABLE SERVICE CATALOG
            </span>
            <span className="text-xs font-condensed text-brand-orange font-bold">
              SUBSCRIPTION ACCESS
            </span>
          </div>

          {/* Subscription Service Feature Blocks */}
          <div className="flex flex-col gap-2.5">
            {[
              {
                title: "INTERNATIONAL LIVE TV",
                desc: `${SERVICE_CATALOG.liveChannels} live channels including news, national networks, regional feeds, and general entertainment.`,
                badge: "27,000+ LIVE",
                badgeColor: "bg-brand-orange text-white",
                icon: Tv,
              },
              {
                title: "ON-DEMAND MOVIES",
                desc: `${SERVICE_CATALOG.movies} feature movies across action, drama, comedy, cinema classics, and new releases.`,
                badge: "150,000+ MOVIES",
                badgeColor: "bg-brand-purple text-white",
                icon: Film,
              },
              {
                title: "ON-DEMAND TV SERIES",
                desc: `${SERVICE_CATALOG.series} complete television series seasons available to binge on demand.`,
                badge: "50,000+ SERIES",
                badgeColor: "bg-brand-green text-black font-bold",
                icon: Film,
              },
              {
                title: "ELECTRONIC PROGRAM GUIDE (EPG)",
                desc: "XMLTV program guide schedule feed included with every subscription plan.",
                badge: "EPG INCLUDED",
                badgeColor: "bg-white/15 text-white",
                icon: Clock,
              },
            ].map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#181818] border border-white/5 hover:border-white/15 transition-all flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 mt-0.5 text-brand-orange">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <h5 className="font-condensed font-bold tracking-wider text-xs text-white uppercase">
                        {cat.title}
                      </h5>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-condensed font-bold ${cat.badgeColor}`}>
                        {cat.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/50 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntertainmentScreenMockup;
