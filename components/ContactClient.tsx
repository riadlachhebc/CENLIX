"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Clock, MapPin, Send, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ContactClient() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "general",
    deviceType: "fire-tv",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim() || formData.message.length < 15) {
      newErrors.message = "Message must be at least 15 characters";
    }
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 700);
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            CUSTOMER ASSISTANCE
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl text-brand-black tracking-tight leading-none">
            CONTACT{" "}
            <br />
            <span className="text-brand-orange">CENLIX SUPPORT.</span>
          </h1>
          <p className="mt-4 text-brand-gray text-base sm:text-lg font-sans">
            Have questions about subscription plans, order status, or device setup instructions? Contact our customer support team.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct channels & Information */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Info Card */}
            <div className="rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card space-y-8">
              <div>
                <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase block mb-1">
                  DIRECT CONTACT
                </span>
                <h2 className="font-display uppercase text-2xl text-brand-black">
                  CENLIX SUPPORT
                </h2>
                <p className="text-xs text-brand-gray font-sans mt-1">
                  We reply to inquiries in the order received.
                </p>
              </div>

              <div className="space-y-6 text-sm font-sans">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-bg text-brand-orange flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-condensed font-bold text-brand-gray uppercase block">
                      EMAIL INQUIRIES
                    </span>
                    <a
                      href="mailto:support@cenlix.com"
                      className="font-semibold text-brand-black hover:text-brand-orange transition-colors"
                    >
                      support@cenlix.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-bg text-brand-purple flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-condensed font-bold text-brand-gray uppercase block">
                      CUSTOMER SERVICE HOURS
                    </span>
                    <p className="text-brand-black font-semibold">
                      Monday – Sunday (US Eastern Time)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-bg text-brand-green flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-condensed font-bold text-brand-gray uppercase block">
                      SERVICE MARKET
                    </span>
                    <p className="text-brand-black font-semibold">
                      CENLIX • United States
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Link Box */}
            <div className="rounded-4xl bg-brand-black text-white p-8 border border-white/10">
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-green uppercase">
                SETUP ASSISTANCE
              </span>
              <h2 className="font-display uppercase text-2xl text-white mt-1">
                LOOKING FOR DEVICE SETUP STEPS?
              </h2>
              <p className="text-white/70 text-xs sm:text-sm font-sans mt-2">
                Check our setup guides for Amazon Fire TV, Android TV, Smart TVs, and Apple devices.
              </p>
              <Link
                href="/devices"
                className="inline-block mt-4 text-xs font-condensed font-bold text-brand-orange hover:underline uppercase"
              >
                BROWSE DEVICE GUIDES →
              </Link>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card">
              {isSuccess ? (
                <div className="py-12 text-center animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-brand-green/20 text-brand-black flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-brand-black" />
                  </div>
                  <h2 className="font-display uppercase text-3xl sm:text-4xl text-brand-black">
                    MESSAGE RECEIVED
                  </h2>
                  <p className="mt-3 text-brand-gray text-base max-w-md mx-auto font-sans leading-relaxed">
                    Thank you, <strong className="text-brand-black">{formData.fullName}</strong>. Your inquiry has been received. Our team will review your message and reply to <strong className="text-brand-black">{formData.email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        subject: "general",
                        deviceType: "fire-tv",
                        message: "",
                      });
                    }}
                    className="mt-8 px-8 py-3.5 rounded-full bg-brand-black text-white font-condensed font-bold tracking-wider text-xs hover:bg-brand-orange transition-colors"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase block mb-1">
                      SUPPORT INQUIRY
                    </span>
                    <h2 className="font-display uppercase text-3xl text-brand-black mb-6">
                      SEND US A MESSAGE
                    </h2>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                        FULL NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="John Doe"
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

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="john@example.com"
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
                  </div>

                  {/* Subject & Device Selector Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                        INQUIRY TOPIC
                      </label>
                      <select
                        id="contact-topic"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-black/10 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-orange"
                      >
                        <option value="general">General Subscription Inquiry</option>
                        <option value="activation">Activation / Credential Questions</option>
                        <option value="setup">Device & Player Setup Assistance</option>
                        <option value="billing">Billing & Renewals</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-device" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                        PRIMARY DEVICE
                      </label>
                      <select
                        id="contact-device"
                        value={formData.deviceType}
                        onChange={(e) => setFormData({ ...formData, deviceType: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-black/10 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-orange"
                      >
                        <option value="fire-tv">Amazon Fire TV / Firestick</option>
                        <option value="android-tv">Android TV / Google TV</option>
                        <option value="apple-tv">Apple TV (tvOS)</option>
                        <option value="smart-tv">Samsung / LG Smart TV</option>
                        <option value="mobile">iPhone / iPad / Android</option>
                        <option value="computer">Computer / Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-condensed font-bold tracking-wider text-brand-black uppercase mb-1.5">
                      DETAILED MESSAGE *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Please describe your question or issue in detail..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3 rounded-2xl bg-brand-bg border text-sm font-sans focus:outline-none focus:ring-2 ${
                        errors.message
                          ? "border-red-500 focus:ring-red-400"
                          : "border-brand-black/10 focus:ring-brand-orange"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1 font-sans">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full font-condensed font-bold tracking-wider text-base text-white gradient-orange-cta shadow-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>SENDING MESSAGE...</span>
                    ) : (
                      <>
                        <span>SUBMIT INQUIRY</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-brand-gray font-sans pt-2">
                    <ShieldCheck className="w-4 h-4 text-brand-green" />
                    <span>Your personal information is kept confidential.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}