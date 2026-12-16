import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import RichText from "@/components/RichText";
import Link from "next/link";
import Image from "next/image";
import livingRoomTv from "@/assets/brand/living-room-tv.webp";
import {
  Tv,
  Monitor,
  Smartphone,
  Laptop,
  CheckCircle2,
  ArrowRight,
  Info,
} from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/devices",
  title: "IPTV Devices & Apps: Fire TV, Smart TV, Apple TV | CENLIX",
  description:
    "Check if your device works with CENLIX: Fire TV, Android TV, Apple TV, Samsung and LG TVs, phones and computers, with the player apps and setup steps for each.",
});

export default function DevicesPage() {
  const deviceGuides = [
    {
      id: "fire-tv",
      name: "AMAZON FIRE TV & FIRESTICK",
      category: "Streaming Media Player / Cube",
      icon: Tv,
      compatibleApps: "TiviMate, IPTV Smarters Pro, XCIPTV Player",
      theme: "orange" as const,
      guide: {
        href: "/blog/iptv-on-fire-tv-compatible-playback-apps",
        label: "Full Fire TV setup guide",
      },
      steps: [
        "Search the Amazon Appstore for your player first. Some players, including TiviMate, aren't listed there and have to be installed with the Downloader app.",
        "Launch the player application on your Fire TV.",
        "Select the option to log in using Xtream Codes API or M3U Playlist.",
        "Enter the Server URL, Username, and Password sent in your CENLIX activation email.",
        "Allow the player to fetch your live TV channels, on-demand catalog, and EPG program guide.",
      ],
      features: ["Remote-control navigation", "7-Day EPG grid display", "Channel favorites list"],
    },
    {
      id: "android-tv",
      name: "ANDROID TV & GOOGLE TV",
      category: "Connected Televisions & Streamers",
      icon: Monitor,
      compatibleApps: "TiviMate, OTT Navigator, IPTV Smarters Pro",
      theme: "green" as const,
      steps: [
        "Open the Google Play Store on your Android TV or Chromecast device.",
        "Search for and install a compatible player app such as TiviMate.",
        "Open the application and navigate to Settings > Playlists > Add Playlist.",
        "Input your CENLIX Xtream Codes API credentials or paste your M3U playlist URL.",
        "Wait for the channel lineup and EPG guide data to synchronize.",
      ],
      features: ["Google TV integration", "Multi-screen / PiP viewing", "Automated guide updates"],
    },
    {
      id: "smart-tvs",
      name: "SAMSUNG & LG SMART TVS",
      category: "Tizen OS & webOS Displays",
      icon: Tv,
      compatibleApps: "IBO Player Pro and other IPTV players in your TV's app store (availability varies by model and year)",
      theme: "purple" as const,
      guide: {
        href: "/blog/iptv-on-samsung-lg-smart-tv",
        label: "Full Samsung & LG setup guide",
      },
      steps: [
        "Open Apps on your Samsung TV, or the LG Content Store (Apps on newer models) on your LG TV.",
        "Search for and install an IPTV player such as IBO Player Pro. Many TV players charge a small one-time activation fee to their developer after a trial.",
        "Note the device ID (often labelled MAC address) and any device key shown on your TV screen.",
        "On a phone or computer, go to the playlist address shown in the app and add your CENLIX playlist using that device ID.",
        "Restart the app on your TV to load your channels and program guide.",
      ],
      features: ["No additional cables or dongles", "Television remote control support", "Direct TV screen playback"],
    },
    {
      id: "apple-devices",
      name: "APPLE TV, IPHONE & IPAD",
      category: "tvOS & iOS Devices",
      icon: Smartphone,
      compatibleApps: "UHF, Smarters Player Lite, GSE Smart IPTV",
      theme: "dark" as const,
      steps: [
        "Install a compatible IPTV playback application from the Apple App Store.",
        "Launch the app and select 'Add Subscription / Playlist'.",
        "Choose 'Xtream Codes API' and enter your CENLIX server address, username, and password.",
        "Enable EPG synchronization in the player's settings.",
        "Stream your channels on your Apple TV or mobile device.",
      ],
      features: ["AirPlay casting support", "Touch and Siri Remote support", "Mobile portability"],
    },
    {
      id: "phones-computers",
      name: "PHONES, TABLETS & COMPUTERS",
      category: "Android, iOS, Windows & macOS",
      icon: Laptop,
      compatibleApps: "IPTV Smarters (phones and tablets), VLC media player (M3U playlists on Windows and macOS)",
      theme: "green" as const,
      steps: [
        "On an Android phone or tablet, install a player from Google Play. On an iPhone or iPad, use the App Store.",
        "Add your CENLIX login as an Xtream Codes account, or paste your M3U playlist URL.",
        "On a Windows or Mac computer, open VLC and choose Media > Open Network Stream (Windows) or File > Open Network (macOS).",
        "Paste your M3U playlist URL and open it. VLC shows channels as a playlist rather than a TV guide.",
        "Remember that each device playing at the same time uses one of your connections.",
      ],
      features: ["Watch away from your main TV", "Works on the devices you already own", "M3U playlist support in VLC"],
    },
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            PLAYBACK COMPATIBILITY
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl text-brand-black tracking-tight leading-none">
            COMPATIBLE DEVICES{" "}
            <br />
            <span className="text-brand-orange">& SETUP GUIDES.</span>
          </h1>
          <p className="mt-6 text-brand-gray text-base sm:text-xl font-sans max-w-2xl mx-auto leading-relaxed">
            Access your CENLIX IPTV subscription using your existing streaming hardware and compatible third-party player applications.
          </p>
        </div>

        <figure className="mb-14 max-w-5xl mx-auto">
          <Image
            src={livingRoomTv}
            alt="Living room TV showing an IPTV player's menu, with a streaming stick plugged into the side of the TV"
            placeholder="blur"
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="w-full h-auto rounded-4xl shadow-card"
          />
        </figure>

        {/* Third-Party Software Clarification Callout */}
        <div className="mb-14 p-6 rounded-3xl bg-white border border-brand-black/5 shadow-card flex items-start gap-4">
          <div className="w-10 h-10 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm text-brand-gray font-sans leading-relaxed">
            <strong className="text-brand-black block font-condensed text-base tracking-wider uppercase mb-1">
              HOW PLAYBACK WORKS WITH YOUR SUBSCRIPTION
            </strong>
            <p>
              CENLIX is an IPTV subscription provider. We do not own or develop proprietary playback players for every device. Instead, we provide standard Xtream Codes credentials and M3U playlist URLs that work with verified, popular IPTV player applications available for your streaming hardware.{" "}
              <Link href="/blog/best-iptv-player-apps" className="text-brand-orange-dark font-semibold underline underline-offset-2">
                Compare the best IPTV player apps for each device
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Before you start */}
        <section aria-labelledby="before-you-start" className="mb-14">
          <h2
            id="before-you-start"
            className="font-display uppercase text-3xl sm:text-4xl text-brand-black mb-6"
          >
            BEFORE YOU START
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              "**A player app.** CENLIX is a subscription, not an app: you add your login to a third-party IPTV player on each device.",
              "**Your login type.** You'll receive an Xtream Codes login and an M3U playlist URL. [Which one should you use?](/blog/m3u-vs-xtream-codes)",
              "**Enough bandwidth.** Every screen playing at once needs its own share of your connection. [Work it out with the speed calculator](/tools/iptv-speed-calculator), and [improve your Wi-Fi](/blog/improving-home-internet-connection-for-streaming) if the TV is far from the router.",
            ].map((text) => (
              <li
                key={text}
                className="rounded-3xl bg-white border border-brand-black/5 shadow-card p-6 text-sm text-brand-gray font-sans leading-relaxed"
              >
                <RichText text={text} />
              </li>
            ))}
          </ul>
        </section>

        {/* Device Guides Grid */}
        <div className="space-y-12" id="setup">
          {deviceGuides.map((guide) => {
            const Icon = guide.icon;
            return (
              <div
                key={guide.id}
                className="rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Device Summary */}
                <div className="lg:col-span-4">
                  <div className="w-14 h-14 rounded-2xl bg-brand-bg text-brand-orange flex items-center justify-center mb-6 shadow-inner">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase">
                    {guide.category}
                  </span>
                  <h2 className="font-display uppercase text-3xl text-brand-black mt-1 mb-3">
                    {guide.name}
                  </h2>
                  <p className="text-xs text-brand-gray font-sans mb-6">
                    <strong>Recommended Compatible Apps:</strong> {guide.compatibleApps}
                  </p>
                  {"guide" in guide && guide.guide && (
                    <Link
                      href={guide.guide.href}
                      className="inline-flex items-center gap-1.5 mb-6 text-sm font-semibold text-brand-orange-dark underline underline-offset-2 hover:text-brand-black"
                    >
                      {guide.guide.label}
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  <div className="space-y-2 pt-4 border-t border-brand-black/5">
                    <span className="text-xs font-condensed font-bold tracking-wider text-brand-black/60 uppercase block mb-1">
                      SUPPORTED CAPABILITIES:
                    </span>
                    {guide.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs font-sans text-brand-black/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Step Walkthrough */}
                <div className="lg:col-span-8 bg-brand-bg rounded-3xl p-6 sm:p-8 border border-brand-black/5">
                  <span className="text-xs font-condensed font-bold tracking-wider text-brand-purple uppercase block mb-4">
                    CONFIGURATION STEPS
                  </span>
                  <ol className="space-y-4">
                    {guide.steps.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-3 text-sm font-sans text-brand-black">
                        <span className="w-6 h-6 rounded-full bg-brand-black text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="mt-16 rounded-4xl bg-gradient-to-r from-[#171717] via-[#221D2D] to-[#171717] text-white p-8 sm:p-12 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs font-condensed font-bold tracking-wider text-brand-green uppercase">
              SETUP ASSISTANCE
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-4xl text-white mt-1">
              NEED HELP CONFIGURING YOUR DEVICE?
            </h2>
            <p className="text-white/60 text-sm sm:text-base font-sans mt-2 max-w-xl">
              Our customer support team is available to assist with player app recommendations and entering your subscription credentials. Many problems can be fixed in minutes with our{" "}
              <Link href="/blog/iptv-troubleshooting" className="text-white underline underline-offset-2 hover:text-brand-green">
                IPTV troubleshooting guide
              </Link>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-white gradient-orange-cta shadow-glow hover:brightness-110 active:scale-95 transition-all shrink-0"
          >
            <span>CONTACT SUPPORT</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
