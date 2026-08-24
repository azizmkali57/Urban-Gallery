"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  Heart,
  Gem,
  Leaf,
  Globe,
  Flower2,
  Droplets,
  Search,
  Gift,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
} from "lucide-react";

// Inline social icons
const InstagramIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const PinterestIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" x2="12" y1="17" y2="21" />
    <path d="M9.5 9.5a3.5 3.5 0 1 1 5.5 2.9c-.8.7-1.5 1.4-1.8 2.6-.3 1.1-.3 2.2-.3 2.2" />
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const WhatsAppIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <path d="M9.5 9.5c.5-1 1.5-1 2 0s1 1.5 0 2.5c-.5.5-1 .5-1.5 1s-1 1-1 2" />
  </svg>
);

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/Collection" },
  { label: "About Us", href: "/AboutUs" },
  { label: "Gallery", href: "/#collections" },
  { label: "Contact", href: "/Contact" },
];

export default function AboutUsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="font-sans text-[#2D2D2D] bg-[#F8F5F1] min-h-screen overflow-x-hidden">

      {/* HERO + NAV */}
      <section className="relative min-h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-plate.png"
            alt="Resin Art"
            className="w-full h-full object-cover object-[62%_center] md:object-center"
          />

          {/* Mobile overlay */}
          <div className="absolute inset-0 bg-black/55 md:hidden"></div>

          {/* Desktop overlay */}
          <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-black/55 via-black/25 to-transparent"></div>
        </div>

        {/* NAVBAR */}
        <nav className="relative z-20 flex justify-between items-center py-5 px-5 sm:px-8 md:px-16">
          <Link href="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Urban Gallery Logo"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>

          <div className="hidden md:flex space-x-6 lg:space-x-8 text-sm tracking-wide">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`transition ${
                  link.label === "About Us"
                    ? "text-[#B39164] border-b border-[#B39164] pb-1"
                    : "text-white/90 hover:text-[#B39164]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <button className="hidden sm:flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-4 lg:px-5 py-2 rounded-full border border-white/30 shadow-sm text-xs lg:text-sm hover:bg-white transition">
              <span className="text-[#B39164]">✎</span>
              <span>Custom Order</span>
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden bg-[#2D2D2D] text-white w-10 h-10 flex items-center justify-center rounded-full"
              aria-label="Open Menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 bg-[#12151A]/95 backdrop-blur-xl flex flex-col items-center justify-center px-8 md:hidden">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center"
              aria-label="Close Menu"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col items-center gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-3xl text-white/85 hover:text-[#B39164] transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <button className="mt-10 flex items-center space-x-2 bg-[#EBE6DC] text-[#2D2D2D] px-6 py-3 rounded-full text-sm">
              <span>Custom Order</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}

        {/* HERO TEXT */}
        <div className="relative z-10 flex items-center min-h-[calc(100svh-80px)] px-5 sm:px-8 md:px-20 pb-14 md:pb-20">
          <div className="w-full max-w-xl md:w-1/2">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-white/75 uppercase mb-4">
              About Us
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-tight mb-2 text-white">
              Our Story.
            </h1>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl italic text-[#D4B896] mb-6">
              Our Art.
            </h2>

            <div className="flex items-center space-x-4 mb-8">
              <div className="h-px bg-white/50 w-12"></div>
              <Heart size={14} className="text-white/60" />
              <div className="h-px bg-white/50 w-12"></div>
            </div>

            <p className="text-white/85 text-sm sm:text-base leading-relaxed mb-5 max-w-md">
              Urban Gallery is more than a brand — it&apos;s a heartfelt journey of turning creativity into timeless keepsakes.
            </p>

            <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-md">
              Every piece we create is a blend of art, passion, and purpose.
            </p>
          </div>
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section className="relative py-16 sm:py-20 md:py-24 px-5 sm:px-8 md:px-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/our-story-bg.png"
            alt="Our Story Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#EBE6DC]/85 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
          <div className="w-full lg:w-1/2">
            <img
              src="/crafted-by-passion.png"
              alt="Crafting Process"
              className="w-full h-[240px] sm:h-[360px] lg:h-[420px] object-cover rounded-2xl shadow-xl"
            />
          </div>

          <div className="w-full lg:w-1/2 relative text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start space-x-3 mb-4">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#B39164] uppercase">
                Our Story
              </span>
              <div className="h-px bg-[#B39164] w-12"></div>
              <Heart size={12} className="text-[#B39164]" />
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-2 text-[#2D2D2D]">
              Crafted from Passion,
            </h3>

            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl italic text-[#8A7961] mb-6 md:mb-8">
              Inspired by You.
            </h3>

            <p className="text-gray-700 text-sm leading-relaxed mb-5 max-w-md mx-auto lg:mx-0">
              What began as a simple creative passion soon blossomed into a journey of endless imagination and craftsmanship.
            </p>

            <p className="text-gray-700 text-sm leading-relaxed mb-7 max-w-md mx-auto lg:mx-0">
              From humble beginnings to cherished creations, we&apos;ve stayed true to one promise — to deliver art that speaks to your heart.
            </p>

            <p className="font-serif italic text-[#B39164] text-xl">
              Thank you for being a part of our story.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="relative py-16 sm:py-20 px-5 sm:px-8 md:px-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/features-bg.png"
            alt="Features Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#F8F5F1]/85 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
            {[
              { icon: <Heart size={28} />, title: "Handmade\nwith Love", desc: "Every piece is carefully crafted by hand with love and precision." },
              { icon: <Gem size={28} />, title: "Premium\nQuality", desc: "We use high-quality materials to ensure lasting beauty." },
              { icon: <Leaf size={28} />, title: "Unique &\nCustomizable", desc: "Designed to reflect your style, your story, and your most special moments." },
              { icon: <Globe size={28} />, title: "Worldwide\nDelivery", desc: "Delivering happiness to your doorstep, wherever you are." },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center bg-white/35 sm:bg-white/25 lg:bg-transparent rounded-2xl p-6 lg:p-0 backdrop-blur-sm"
              >
                <div className="w-16 h-16 rounded-full border border-[#B39164]/40 bg-[#F3EFE8]/90 backdrop-blur-sm flex items-center justify-center text-[#B39164] mb-5 shadow-sm">
                  {feature.icon}
                </div>

                <h4 className="font-serif text-xl mb-3 whitespace-pre-line leading-snug text-[#2D2D2D]">
                  {feature.title}
                </h4>

                <p className="text-xs sm:text-sm lg:text-xs text-gray-600 leading-relaxed max-w-[230px]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR MISSION SECTION */}
      <section className="relative py-16 sm:py-20 md:py-24 text-white overflow-hidden flex items-center min-h-[460px] md:min-h-[500px]">
        <div className="absolute inset-0 z-0">
          <img
            src="/mission-bg.png"
            alt="Our Mission Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#2E2B28]/55 md:bg-[#2E2B28]/35"></div>
        </div>

        <div className="w-full md:w-1/2 px-5 sm:px-8 md:px-20 z-10 relative text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-3 mb-6 opacity-90">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">
              Our Mission
            </span>
            <div className="h-px bg-white w-12"></div>
            <Heart size={12} />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-2">
            Bringing Creativity
          </h2>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl italic text-[#B39164] mb-7">
            Into Your Life.
          </h2>

          <p className="text-gray-200 text-sm leading-relaxed max-w-md mx-auto md:mx-0">
            We aim to inspire and connect people through art that preserves memories, celebrates emotions, and adds beauty to everyday life.
          </p>
        </div>

        <div className="absolute right-0 top-0 h-full w-1/2 hidden md:block z-10 pointer-events-none">
          <img
            src="/dark-plate.png"
            alt="Resin Art Plate Dark"
            className="h-[120%] w-auto absolute top-1/2 right-[-18%] lg:right-[-10%] -translate-y-1/2 object-cover rounded-full opacity-80"
          />
        </div>
      </section>

      {/* PROCESS / STEPS SECTION */}
      <section className="relative py-16 sm:py-20 md:py-24 px-5 sm:px-8 md:px-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/process-bg.png"
            alt="Process Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#F8F5F1]/85 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="mb-5">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#8A7961] uppercase">
              Made with care, just for you
            </span>
          </div>

          <div className="flex items-center justify-center space-x-3 mb-12 md:mb-16">
            <div className="h-px bg-[#B39164] w-12"></div>
            <Heart size={12} className="text-[#B39164]" />
            <div className="h-px bg-[#B39164] w-12"></div>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-[#B39164]/40 z-0"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative z-10">
              {[
                { num: "01", icon: <Flower2 size={28} />, title: "Handpicked Materials", desc: "We carefully select each material for its beauty, quality, and meaning." },
                { num: "02", icon: <Droplets size={28} />, title: "Thoughtful Creation", desc: "Every piece is poured, designed, and crafted with patience and precision." },
                { num: "03", icon: <Search size={28} />, title: "Detail & Perfection", desc: "We focus on the little details that make every piece truly unique." },
                { num: "04", icon: <Gift size={28} />, title: "Packed with Love", desc: "Each order is packed beautifully and delivered to you with love." },
              ].map((step, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center text-center bg-white/35 sm:bg-white/25 lg:bg-transparent rounded-2xl p-6 lg:p-0 backdrop-blur-sm"
                >
                  <div className="w-20 h-20 rounded-full border border-[#B39164] bg-[#F8F5F1]/70 shadow-sm flex items-center justify-center text-[#8A7961] mb-6 relative">
                    {step.icon}
                  </div>

                  <h4 className="font-serif text-lg mb-3 text-[#2D2D2D]">
                    <span className="text-[#B39164] font-sans text-sm font-bold mr-2">
                      {step.num}.
                    </span>
                    {step.title}
                  </h4>

                  <p className="text-xs sm:text-sm lg:text-xs text-gray-600 leading-relaxed max-w-[230px]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative text-white py-16 sm:py-20 px-5 sm:px-8 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/cta-bg.png"
            alt="Call to Action Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#2E2B28]/80 backdrop-blur-[1px]"></div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-4 text-white leading-tight">
            Let&apos;s Create Something Beautiful Together
          </h2>

          <p className="text-gray-200 text-sm mb-8 max-w-xl mx-auto">
            Have a custom idea in mind? We would love to bring it to life.
          </p>

          <button className="bg-[#EBE6DC] text-[#2D2D2D] hover:bg-white transition-colors px-8 py-3 rounded-full flex items-center space-x-2 mx-auto text-sm font-medium shadow-md">
            <span>Custom Order</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative bg-[#171B20] text-gray-400 py-14 sm:py-16 px-5 sm:px-8 md:px-20 text-sm overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#12151A]/90 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-12 text-center sm:text-left">

            {/* Brand Info */}
            <div className="sm:col-span-2 lg:col-span-2">
              <Link href="/" className="inline-block mb-6">
                <img
                  src="/logo.png"
                  alt="Urban Gallery Logo"
                  className="h-12 w-auto object-contain brightness-110 mx-auto sm:mx-0"
                />
              </Link>

              <p className="leading-relaxed mb-6 max-w-xs mx-auto sm:mx-0 text-gray-300 text-xs">
                Timeless resin art that captures your memories and emotions in the most beautiful way.
              </p>

              <div className="flex justify-center sm:justify-start space-x-4">
                <a href="#" className="text-gray-400 hover:text-[#B39164] transition-colors" aria-label="Instagram">
                  <InstagramIcon size={18} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[#B39164] transition-colors" aria-label="Facebook">
                  <FacebookIcon size={18} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[#B39164] transition-colors" aria-label="Pinterest">
                  <PinterestIcon size={18} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[#B39164] transition-colors" aria-label="WhatsApp">
                  <WhatsAppIcon size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[#B39164] font-medium mb-5 text-sm tracking-wide">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-white transition text-xs">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Care */}
            <div>
              <h4 className="text-[#B39164] font-medium mb-5 text-sm tracking-wide">
                Customer Care
              </h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition text-xs">Custom Order</a></li>
                <li><a href="#" className="hover:text-white transition text-xs">Shipping &amp; Delivery</a></li>
                <li><a href="#" className="hover:text-white transition text-xs">Returns &amp; Exchanges</a></li>
                <li><a href="#" className="hover:text-white transition text-xs">FAQ</a></li>
              </ul>
            </div>

            {/* Contact + Newsletter */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="text-[#B39164] font-medium mb-5 text-sm tracking-wide">
                Contact Us
              </h4>

              <ul className="space-y-4 text-xs mb-8 max-w-xs mx-auto sm:mx-0">
                <li className="flex items-center justify-center sm:justify-start space-x-3">
                  <Mail size={16} className="text-[#B39164] flex-shrink-0" />
                  <span className="text-gray-300 break-all">urbangallery.art@gmail.com</span>
                </li>

                <li className="flex items-center justify-center sm:justify-start space-x-3">
                  <Phone size={16} className="text-[#B39164] flex-shrink-0" />
                  <span className="text-gray-300">+91 98765 43210</span>
                </li>

                <li className="flex items-center justify-center sm:justify-start space-x-3">
                  <MapPin size={16} className="text-[#B39164] flex-shrink-0" />
                  <span className="text-gray-300">India</span>
                </li>
              </ul>

              <h4 className="text-[#B39164] font-medium mb-4 text-sm tracking-wide">
                Stay Connected
              </h4>

              <p className="text-xs mb-4 text-gray-400 max-w-xs mx-auto sm:mx-0">
                Subscribe to get updates on new collections and offers.
              </p>

              <div className="flex border border-gray-700 bg-black/30 rounded-full overflow-hidden p-1 focus-within:border-[#B39164] transition max-w-xs mx-auto sm:mx-0">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-transparent border-none outline-none px-4 py-2 w-full text-white placeholder-gray-500 text-xs"
                />
                <button
                  className="bg-[#EBE6DC] text-black w-9 h-9 rounded-full flex items-center justify-center hover:bg-white transition flex-shrink-0"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="text-center pt-8 border-t border-gray-800/80 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500">
            <span>© 2025 Urban Gallery. All Rights Reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}