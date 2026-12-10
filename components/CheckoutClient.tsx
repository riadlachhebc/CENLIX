"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Mail,
  Tv,
  Film,
  Clapperboard,
  Info,
  AlertCircle,
} from "lucide-react";
import {
  subscriptionPricing,
  DURATION_OPTIONS,
  CONNECTION_OPTIONS,
  DurationMonths,
  ConnectionCount,
  getSubscriptionPrice,
  SERVICE_CATALOG,
} from "@/lib/pricingData";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const rawDuration = parseInt(searchParams.get("duration") || "12", 10) as DurationMonths;
  const rawConnections = parseInt(searchParams.get("connections") || "1", 10) as ConnectionCount;

  const validDurations: DurationMonths[] = [1, 3, 6, 12];
  const validConnections: ConnectionCount[] = [1, 2, 3, 4];

  const initialDuration: DurationMonths = validDurations.includes(rawDuration)
    ? rawDuration
    : 12;
  const initialConnections: ConnectionCount = validConnections.includes(rawConnections)
    ? rawConnections
    : 1;

  const [duration, setDuration] = useState<DurationMonths>(initialDuration);
  const [connections, setConnections] = useState<ConnectionCount>(initialConnections);

  const priceInfo = getSubscriptionPrice(duration, connections);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    device: "firestick",
    playerApp: "tivimate",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderReference, setOrderReference] = useState("");

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = "Please enter your full name";
    if (!formData.email.trim()) {
      errs.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }
    return errs;
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!priceInfo.isAvailable) {
      return;
    }

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      const randomRef = "CNX-" + Math.floor(100000 + Math.random() * 900000);
      setOrderReference(randomRef);
      setIsSubmitting(false);
      setOrderSubmitted(true);
    }, 700);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Back Link */}
      <div className="mb-6">
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 text-xs font-condensed font-bold tracking-wider text-brand-black/70 hover:text-brand-orange uppercase transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO CALCULATOR</span>
        </Link>
      </div>

      {orderSubmitted ? (
        /* Order Confirmation View */
        <div className="rounded-4xl bg-white p-8 sm:p-14 border border-brand-black/5 shadow-card text-center max-w-2xl mx-auto animate-in fade-in duration-300">
          <div className="w-16 h-16 rounded-full bg-brand-green/20 text-brand-black flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-brand-black" />
          </div>

          <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase block mb-1">
            SUBSCRIPTION ORDER REGISTERED
          </span>
          <h1 className="font-display uppercase text-3xl sm:text-5xl text-brand-black mb-3">
            ORDER RECEIVED
          </h1>

          <div className="p-4 rounded-2xl bg-brand-bg border border-brand-black/5 text-xs font-mono text-brand-gray mb-6">
            ORDER REFERENCE: <strong className="text-brand-black">{orderReference}</strong>
          </div>

          <p className="text-sm sm:text-base text-brand-gray font-sans leading-relaxed mb-6">
            Thank you, <strong className="text-brand-black">{formData.fullName}</strong>. Your subscription request for{" "}
            <strong className="text-brand-black">
              {duration} {duration === 1 ? "Month" : "Months"} ({connections}{" "}
              {connections === 1 ? "Connection" : "Connections"})
            </strong>{" "}
            has been registered at <strong className="text-brand-black">{priceInfo.priceFormatted}</strong>.
          </p>

          {/* Next Steps Card */}
          <div className="p-6 rounded-3xl bg-brand-bg text-left border border-brand-black/5 space-y-3 mb-8">
            <h4 className="font-condensed font-bold text-xs uppercase tracking-wider text-brand-black">
              WHAT HAPPENS NEXT:
            </h4>
            <ol className="space-y-2 text-xs sm:text-sm font-sans text-brand-black/80 list-decimal pl-4">
              <li>
                Your order is verified and subscription credentials (Xtream Codes API details and M3U playlist URL) are generated.
              </li>
              <li>
                Credentials and playlist links will be dispatched directly to <strong className="text-brand-black">{formData.email}</strong>.
              </li>
              <li>
                Follow the device setup instructions for your chosen device ({formData.device}) to begin streaming.
              </li>
            </ol>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/devices"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-brand-black text-white font-condensed font-bold tracking-wider text-xs hover:bg-brand-orange transition-colors"
            >
              VIEW DEVICE SETUP GUIDES
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-brand-bg text-brand-black font-condensed font-bold tracking-wider text-xs hover:bg-white border border-brand-black/10 transition-colors"
            >
              RETURN TO HOMEPAGE
            </Link>
          </div>
        </div>
      ) : (
        /* Main Checkout Form & Summary */
        <div>
          <div className="mb-10 text-center sm:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-3">
              SUBSCRIPTION CHECKOUT
            </span>
            <h1 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none">
              REVIEW & COMPLETE YOUR ORDER
            </h1>
            <p className="mt-2 text-brand-gray text-sm sm:text-base font-sans">
              Confirm your subscription configuration to receive your IPTV activation instructions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Configured Plan Summary Card */}
            <div className="lg:col-span-5 rounded-4xl bg-white p-6 sm:p-8 border border-brand-black/5 shadow-card space-y-6">
              <div>
                <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase block mb-1">
                  SELECTED SUBSCRIPTION
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="font-display uppercase text-3xl text-brand-black">
                    {duration} {duration === 1 ? "MONTH" : "MONTHS"}
                  </h3>
                  <span className="font-display text-2xl text-brand-black">
                    {priceInfo.priceFormatted}
                  </span>
                </div>
                <span className="text-xs text-brand-gray font-condensed uppercase block mt-1">
                  {connections} {connections === 1 ? "SIMULTANEOUS CONNECTION" : "SIMULTANEOUS CONNECTIONS"}
                </span>
              </div>

              {/* In-Checkout Adjusters */}
              <div className="pt-4 border-t border-brand-black/5 space-y-4">
                <div>
                  <span className="text-[11px] font-condensed font-bold tracking-wider text-brand-black/60 uppercase block mb-1.5">
                    DURATION:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {DURATION_OPTIONS.map((d) => {
                      const tierPrice = getSubscriptionPrice(d.months, connections);
                      return (
                        <button
                          key={d.months}
                          type="button"
                          onClick={() => setDuration(d.months)}
                          className={`py-2 px-2 rounded-xl text-xs font-condensed font-bold tracking-wider transition-all text-center ${
                            duration === d.months
                              ? "bg-brand-black text-white"
                              : "bg-brand-bg text-brand-black hover:bg-brand-black/5"
                          }`}
                        >
                          <div>{d.label}</div>
                          <div className="text-[10px] opacity-75">{tierPrice.priceFormatted}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-condensed font-bold tracking-wider text-brand-black/60 uppercase block mb-1.5">
                    SIMULTANEOUS CONNECTIONS:
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {CONNECTION_OPTIONS.map((c) => (
                      <button
                        key={c.count}
                        type="button"
                        onClick={() => setConnections(c.count)}
                        className={`py-2 px-1 rounded-xl text-xs font-condensed font-bold tracking-wider transition-all text-center ${
                          connections === c.count
                            ? "bg-brand-black text-white"
                            : "bg-brand-bg text-brand-black hover:bg-brand-black/5"
                        }`}
                      >
                        {c.count} {c.count === 1 ? "STREAM" : "STREAMS"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Service Catalog Features Included */}
              <div className="pt-4 border-t border-brand-black/5 space-y-2 text-xs font-sans text-brand-black/85">
                <span className="text-[11px] font-condensed font-bold tracking-wider text-brand-black/60 uppercase block mb-1">
                  INCLUDED CATALOG:
                </span>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                  <span>{SERVICE_CATALOG.labelLiveChannels}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                  <span>{SERVICE_CATALOG.labelMovies}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                  <span>{SERVICE_CATALOG.labelSeries}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                  <span>Electronic Program Guide (EPG) Included</span>
                </div>
              </div>
            </div>

            {/* Right Column: Order Form */}
            <div className="lg:col-span-7 rounded-4xl bg-white p-6 sm:p-10 border border-brand-black/5 shadow-card">
              <form onSubmit={handleOrderSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-display uppercase text-2xl text-brand-black mb-1">
                    SUBSCRIBER INFORMATION
                  </h3>
                  <p className="text-xs text-brand-gray font-sans">
                    Your service credentials and playlist link will be sent to this email address.
                  </p>
                </div>

                {/* Price Status Banner if not available */}
                {!priceInfo.isAvailable && (
                  <div className="p-4 rounded-2xl bg-brand-orange/10 border border-brand-orange/30 text-brand-black flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm font-sans">
                      <strong className="block font-condensed uppercase font-bold text-brand-orange">
                        PRICE COMING SOON
                      </strong>
                      <span>
                        Pricing for {duration} {duration === 1 ? "Month" : "Months"} with {connections}{" "}
                        {connections === 1 ? "Connection" : "Connections"} is currently being finalized. Please select 1 Connection to continue with confirmed base pricing.
                      </span>
                    </div>
                  </div>
                )}

                {/* Full Name */}
                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                    FULL NAME *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    placeholder="Jane Smith"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl bg-brand-bg border text-sm font-sans focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? "border-red-500 focus:ring-red-400"
                        : "border-brand-black/10 focus:ring-brand-orange"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1 font-sans">{errors.fullName}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                    EMAIL ADDRESS (FOR ACTIVATION CREDENTIALS) *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl bg-brand-bg border text-sm font-sans focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-400"
                        : "border-brand-black/10 focus:ring-brand-orange"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1 font-sans">{errors.email}</p>
                  )}
                </div>

                {/* Device & Player Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkout-device" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                      PRIMARY PLAYBACK DEVICE
                    </label>
                    <select
                      id="checkout-device"
                      value={formData.device}
                      onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-black/10 text-xs sm:text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-orange"
                    >
                      <option value="firestick">Amazon Fire TV / Firestick</option>
                      <option value="android-tv">Android TV / Google TV</option>
                      <option value="apple-tv">Apple TV (tvOS)</option>
                      <option value="smart-tv">Samsung / LG Smart TV</option>
                      <option value="mobile">iOS / Android Mobile</option>
                      <option value="computer">Windows / Mac Computer</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="checkout-player" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                      PREFERRED PLAYBACK APP
                    </label>
                    <select
                      id="checkout-player"
                      value={formData.playerApp}
                      onChange={(e) => setFormData({ ...formData, playerApp: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-black/10 text-xs sm:text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-orange"
                    >
                      <option value="tivimate">TiviMate IPTV Player</option>
                      <option value="smarters">IPTV Smarters Pro</option>
                      <option value="xciptv">XCIPTV Player</option>
                      <option value="iboplayer">IBO Player (Smart TV)</option>
                      <option value="other">Other / Not Sure (Provide All Formats)</option>
                    </select>
                  </div>
                </div>

                {/* Payment Gateway Integration Placeholder Box */}
                <div className="p-5 rounded-2xl bg-brand-bg border border-brand-black/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-condensed font-bold tracking-wider text-brand-black uppercase flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-brand-orange" />
                      PAYMENT METHOD SELECTION
                    </span>
                    <span className="px-2 py-0.5 rounded bg-brand-orange/15 text-brand-orange text-[10px] font-condensed font-bold uppercase">
                      INTEGRATION PLACEHOLDER
                    </span>
                  </div>

                  <p className="text-xs text-brand-gray font-sans leading-relaxed">
                    Payment processing integration connects directly to your chosen merchant gateway (e.g., Stripe, PayPal, or crypto merchant).
                  </p>
                </div>

                {/* Submit CTA */}
                {priceInfo.isAvailable ? (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full font-condensed font-bold tracking-wider text-base text-white gradient-orange-cta shadow-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>PROCESSING ORDER REQUEST...</span>
                    ) : (
                      <span>SUBMIT SUBSCRIPTION ORDER ({priceInfo.priceFormatted})</span>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full py-4 rounded-full font-condensed font-bold tracking-wider text-sm bg-brand-black/20 text-brand-black/50 cursor-not-allowed border border-brand-black/10 select-none"
                  >
                    CONTINUE TO CHECKOUT (PRICE COMING SOON)
                  </button>
                )}

                <div className="flex items-center justify-center gap-2 text-xs text-brand-gray font-sans">
                  <ShieldCheck className="w-4 h-4 text-brand-green" />
                  <span>Order fulfillment instructions sent upon confirmation.</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CheckoutClient() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <Suspense
        fallback={
          <div className="max-w-5xl mx-auto py-24 text-center">
            <h1 className="font-display uppercase text-3xl sm:text-5xl text-brand-black mb-3">
              SECURE SUBSCRIPTION CHECKOUT
            </h1>
            <span className="font-condensed font-bold text-sm tracking-wider uppercase text-brand-orange animate-pulse">
              LOADING CHECKOUT...
            </span>
          </div>
        }
      >
        <CheckoutContent />
      </Suspense>
    </div>
  );
}
