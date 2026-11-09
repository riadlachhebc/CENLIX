import React from "react";
import { Play, Wifi, Battery, Search, Radio, Tv } from "lucide-react";

export const DeviceMockup: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div
      className={`relative w-64 sm:w-72 rounded-[44px] bg-[#0A0A0A] p-3 shadow-2xl border-4 border-[#2A2A2A] text-white select-none ${className}`}
      style={{
        boxShadow: "0 25px 60px -15px rgba(0,0,0,0.4), inset 0 0 0 2px rgba(255,255,255,0.1)",
      }}
    >
      {/* Dynamic Island / Speaker Pill */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-30 flex items-center justify-between px-3">
        <div className="w-2.5 h-2.5 rounded-full bg-brand-orange/70 animate-pulse" />
        <div className="w-3 h-3 rounded-full bg-[#1A1A1A] border border-white/10" />
      </div>

      {/* Screen Container */}
      <div className="relative rounded-[36px] bg-[#121212] overflow-hidden pt-8 pb-5 px-3.5 flex flex-col gap-3 min-h-[440px] border border-white/5">
        {/* Status bar */}
        <div className="flex items-center justify-between text-[10px] text-white/60 font-mono px-1">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[10px] font-condensed tracking-wider text-brand-orange font-bold uppercase">
              CENLIX SUBSCRIPTION
            </span>
            <h4 className="font-display uppercase text-sm tracking-wide">MOBILE PLAYBACK</h4>
          </div>
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
            <Search className="w-3 h-3 text-white/70" />
          </div>
        </div>

        {/* Video stream container */}
        <div className="relative rounded-2xl bg-gradient-to-br from-[#2D1B4E] to-[#120E22] p-3 border border-brand-purple/30 overflow-hidden">
          <div className="flex items-center justify-between text-[9px] mb-2 font-condensed font-bold">
            <span className="px-1.5 py-0.5 rounded bg-brand-orange text-white">LIVE HD</span>
            <span className="text-white/60">LIVE BROADCAST FEED</span>
          </div>

          <div className="relative aspect-video rounded-xl bg-black/50 flex items-center justify-center overflow-hidden my-1">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="w-8 h-8 rounded-full bg-brand-orange/90 flex items-center justify-center shadow-lg">
              <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
            </div>
            <div className="absolute bottom-1.5 left-2 right-2 flex justify-between text-[9px] font-mono text-white/80">
              <span>LIVE FEED</span>
              <span>1080P HD</span>
            </div>
          </div>

          <div className="text-[11px] font-bold text-white truncate mt-1">
            Evening Sports & News Coverage
          </div>
        </div>

        {/* Compatible player category list */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[9px] font-condensed font-bold tracking-wider text-white/40 uppercase">
            PLAYBACK CATEGORIES
          </span>
          {[
            { name: "LIVE TV CHANNELS", cat: "BROADCAST", live: true },
            { name: "SPORTS FEEDS", cat: "LIVE COVERAGE", live: true },
            { name: "ON-DEMAND MOVIES", cat: "CATALOG", live: false },
          ].map((ch, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5 text-xs"
            >
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                <div>
                  <div className="font-condensed font-bold text-[11px] text-white">{ch.name}</div>
                  <div className="text-[9px] text-white/40">{ch.cat}</div>
                </div>
              </div>
              <span className="text-[9px] font-mono text-brand-orange font-bold">
                {ch.live ? "LIVE" : "VOD"}
              </span>
            </div>
          ))}
        </div>

        {/* Home Indicator bar */}
        <div className="w-20 h-1 bg-white/20 rounded-full mx-auto mt-auto" />
      </div>
    </div>
  );
};

export default DeviceMockup;
