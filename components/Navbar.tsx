"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { name: "SUBSCRIPTIONS", href: "/pricing" },
  { name: "WHAT'S INCLUDED", href: "/features" },
  { name: "HOW IT WORKS", href: "/how-it-works" },
  { name: "DEVICES", href: "/devices" },
  { name: "BLOG", href: "/blog" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pt-3 sm:pt-5 pointer-events-none transition-all duration-300">
      <nav
        aria-label="Main Navigation"
        className={`pointer-events-auto w-full max-w-5xl rounded-full bg-[#101010] text-white px-4 sm:px-6 py-2.5 sm:py-3 border border-white/10 shadow-2xl backdrop-blur-xl flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "scale-[0.98] shadow-black/40 border-white/15" : ""
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <Logo variant="light" size="sm" />
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 sm:gap-2 lg:gap-6 font-condensed tracking-wider font-semibold text-sm">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-full transition-all duration-150 ${
                  isActive
                    ? "text-white bg-white/10 font-bold"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Primary CTA Button */}
          <Link
            href="/pricing"
            className="group relative inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-condensed font-bold tracking-wider text-xs sm:text-sm text-white gradient-orange-cta shadow-md hover:brightness-110 active:scale-95 transition-all duration-200 border border-white/20 whitespace-nowrap overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <span>EXPLORE PLANS</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform" />
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay Dropdown */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-20 z-50 md:hidden bg-[#101010]/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-3 rounded-2xl font-condensed font-bold tracking-wider text-base transition-colors ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
              <Link
                href="/pricing"
                className="w-full text-center py-3.5 rounded-full font-condensed font-bold tracking-wider text-white gradient-orange-cta shadow-lg"
              >
                EXPLORE SUBSCRIPTION PLANS
              </Link>
              <Link
                href="/faq"
                className="text-center py-2 text-xs font-condensed tracking-wider text-white/50 hover:text-white"
              >
                HAVE QUESTIONS? VISIT OUR FAQ
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
