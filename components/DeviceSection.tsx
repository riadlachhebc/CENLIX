import React from "react";
import RichText from "./RichText";
import Link from "next/link";
import {
  Tv,
  Smartphone,
  Laptop,
  Monitor,
  CheckCircle2,
  ArrowUpRight,
  Info,
} from "lucide-react";

export const DeviceSection: React.FC = () => {
  const devices = [
    {
      name: "AMAZON FIRE TV",
      category: "Streaming Media Stick / Cube",
      desc: "Access your subscription on Fire TV Stick or Cube devices using compatible IPTV player applications such as TiviMate or IPTV Smarters. [Set up CENLIX on Fire TV](/blog/iptv-on-fire-tv-compatible-playback-apps).",
      icon: Tv,
      badge: "REMOTE-CONTROL FRIENDLY",
      playbackApps: ["TiviMate IPTV Player", "IPTV Smarters Pro", "XCIPTV Player"],
    },
    {
      name: "ANDROID TV & GOOGLE TV",
      category: "Connected Streamers & Televisions",
      desc: "Compatible with Chromecast with Google TV, Nvidia Shield, and Android TV units using media players available in the Google Play Store.",
      icon: Monitor,
      badge: "WIDE APP SELECTION",
      playbackApps: ["TiviMate", "OTT Navigator", "IPTV Smarters Pro"],
    },
    {
      name: "SMART TVS",
      category: "Samsung & LG Displays",
      desc: "Compatible Samsung Tizen and LG webOS Smart TVs can access the service through supported third-party player apps available in TV app stores.",
      icon: Tv,
      badge: "LIVING ROOM SCREEN",
      playbackApps: ["IBO Player Pro", "Other players in your TV's app store"],
    },
    {
      name: "APPLE DEVICES",
      category: "Apple TV, iPhone & iPad",
      desc: "Stream your subscription on Apple TV 4K, iPhone, iPad, and Mac computers through compatible playback clients available on the App Store.",
      icon: Smartphone,
      badge: "IOS & TVOS COMPATIBLE",
      playbackApps: ["UHF", "Smarters Player Lite", "GSE Smart IPTV"],
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-3">
              PLAYBACK COMPATIBILITY
            </span>
            <h2 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none">
              IPTV ON FIRE TV, SMART TVS,
              {" "}<br />
              <span className="text-brand-orange">APPLE TV AND PHONES.</span>
            </h2>
          </div>
          <p className="text-brand-gray text-base max-w-md font-sans">
            Access your CENLIX IPTV subscription using your existing hardware and your preferred compatible third-party IPTV playback player.
          </p>
        </div>

        {/* 4 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {devices.map((device, idx) => {
            const Icon = device.icon;
            return (
              <div
                key={idx}
                className="rounded-4xl bg-white p-6 sm:p-8 border border-brand-black/5 shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-bg text-brand-black flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase">
                    {device.category}
                  </span>
                  <h3 className="font-display uppercase text-2xl text-brand-black mt-1 mb-3">
                    {device.name}
                  </h3>
                  <p className="text-brand-gray text-xs sm:text-sm font-sans leading-relaxed mb-6">
                    <RichText text={device.desc} />
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-black/5">
                  <span className="inline-block text-[10px] font-condensed font-bold tracking-wider text-brand-purple uppercase mb-2">
                    POPULAR COMPATIBLE APPS:
                  </span>
                  <ul className="space-y-1.5 text-xs text-brand-black/80 font-sans">
                    {device.playbackApps.map((app, aIdx) => (
                      <li key={aIdx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                        <span className="truncate">{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Third-party notice callout banner */}
        <div className="mt-12 p-6 rounded-3xl bg-white border border-brand-black/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <p className="font-condensed font-bold text-sm tracking-wide text-brand-black uppercase">
                IMPORTANT PLAYBACK NOTICE
              </p>
              <p className="text-xs text-brand-gray font-sans max-w-2xl leading-relaxed">
                CENLIX is an IPTV subscription provider and does not develop or own third-party playback software. Customers use compatible IPTV players installed on their devices. All product names, logos, and brands are property of their respective owners and used strictly for compatibility identification.
              </p>
            </div>
          </div>
          <Link
            href="/devices"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-brand-black text-white font-condensed font-bold tracking-wider text-xs hover:bg-brand-orange transition-colors shrink-0"
          >
            <span>VIEW SETUP GUIDES</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DeviceSection;
