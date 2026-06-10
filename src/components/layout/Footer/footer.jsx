"use client";

import { motion } from "framer-motion";
import { BiMapPin, BiPhone } from "react-icons/bi";
import { BsFacebook, BsInstagram, BsMailbox } from "react-icons/bs";

const quickLinks = [
  "Collections",
  "Custom Order",
  "About Us",
  "Gallery",
  "Contact",
];
const collections = [
  "Frames",
  "Nikkah Frames",
  "Wedding Cards",
  "Clocks",
  "Wall Art",
  "Car Frames",
];

const socialIcons = [
  { Icon: BsInstagram, href: "#", label: "Instagram" },
  { Icon: BsFacebook, href: "#", label: "Facebook" },
  {
    Icon: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.468 17.204l-2.978-2.978 7.272-7.272 2.978 2.978-7.272 7.272zm-3.564-3.448l-1.286-1.286 7.272-7.272 1.286 1.286-7.272 7.272z" />
      </svg>
    ),
    href: "#",
    label: "Pinterest",
  },
  {
    Icon: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    href: "https://wa.me/923001234567",
    label: "WhatsApp",
  },
];

export default function Footer() {
  return (
    <div className="relative z-10">
    <footer className="relative overflow-hidden">
  {/* Background Image */}
  <div
    className="absolute inset-0 bg-right bg-cover bg-no-repeat"
    style={{
      backgroundImage: "url('/footer.png')",
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute " />

  {/* Extra Blur Layer */}
  <div className="absolute inset-0 backdrop-blur-[1px]" />
      {/* Top gold line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      {/* Ambient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-10 lg:px-16 pt-14 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}

          <div className="flex items-center gap-3 mb-4">
            <img
              src="/logo.png"
              alt="Urban Gallery Logo"
              width={180}
              height={60}
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins text-xs tracking-[0.25em] uppercase text-gold font-medium mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-poppins text-white/50 text-[13px] hover:text-gold transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-poppins text-xs tracking-[0.25em] uppercase text-gold font-medium mb-5">
              Collections
            </h4>
            <ul className="space-y-3">
              {collections.map((col) => (
                <li key={col}>
                  <a
                    href="#collections"
                    className="font-poppins text-white/50 text-[13px] hover:text-gold transition-colors duration-200"
                  >
                    {col}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Let's Connect */}
          <div>
            <h4 className="font-poppins text-xs tracking-[0.25em] uppercase text-gold font-medium mb-5">
              Let's Connect
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <BiMapPin
                  size={14}
                  className="text-gold mt-0.5 flex-shrink-0"
                />
                <span className="font-poppins text-white/50 text-[13px] leading-relaxed">
                  Worldwide Delivery
                </span>
              </li>
              <li className="flex items-start gap-3">
                <BsMailbox
                  size={14}
                  className="text-gold mt-0.5 flex-shrink-0"
                />
                <a
                  href="mailto:hello@urbangallery.com"
                  className="font-poppins text-white/50 text-[13px] hover:text-gold transition-colors"
                >
                  hello@urbangallery.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <BiPhone size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+923001234567"
                  className="font-poppins text-white/50 text-[13px] hover:text-gold transition-colors"
                >
                  +92 300 1234567
                </a>
              </li>
            </ul>

            {/* CTA button */}
            <div className="mt-6">
              <div className="font-poppins text-[10px] tracking-[0.2em] uppercase text-gold/60 mb-3">
                Let's Create Something Personal
              </div>
              <a
                href="https://wa.me/923001234567"
                className="inline-flex items-center gap-2 border border-gold/40 text-gold font-poppins text-xs font-medium px-5 py-2.5 rounded-full hover:bg-gold hover:text-white hover:border-gold transition-all duration-300"
              >
                Start Your Piece →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-poppins text-white/30 text-[12px]">
            © 2025 UrbanGallery. All Rights Reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Shipping Policy"].map(
              (link) => (
                <a
                  key={link}
                  href="#"
                  className="font-poppins text-white/25 text-[11px] hover:text-gold/60 transition-colors duration-200"
                >
                  {link}
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
    </div>
  );
}
